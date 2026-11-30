import { shuffle } from "lodash";
import { songs } from "./songs";

// Real-world gigs have tuning, banter and changeovers between songs.
export const CHANGEOVER_MINS = 0.5;
export const MIN_CUSTOM_MINS = 10;
export const MAX_CUSTOM_MINS = 360;
const OVERSHOOT_MINS = 1; // how far past the target we'll tolerate

export const songMins = (song) => song.length + CHANGEOVER_MINS;
export const totalMins = (list) => list.reduce((sum, s) => sum + songMins(s), 0);

export function resolveGigLength(state) {
  if (state.gigLength === "other") {
    const n = parseInt(state.customGigLength, 10);
    if (Number.isNaN(n)) return 60;
    return Math.min(MAX_CUSTOM_MINS, Math.max(MIN_CUSTOM_MINS, n));
  }
  return parseInt(state.gigLength, 10);
}

export function formatDuration(mins) {
  const m = Math.round(mins);
  const h = Math.floor(m / 60);
  const rest = m % 60;
  if (h === 0) return `${rest} min`;
  return rest === 0 ? `${h} hr` : `${h} hr ${rest} min`;
}

function eraScore(songYear, midOfEra) {
  return Math.abs(parseInt(midOfEra, 10) - songYear) <= 5 ? 1 : 0;
}

function scoreSongs(state) {
  const bangersOnly = Number(state.bangersOnly);
  const famFriendly = Number(state.famFriendly);
  return Object.keys(songs).map((name) => {
    const s = songs[name];
    return {
      name,
      ...s,
      // small jitter so regenerating gives a different (but still sensible) list
      score:
        s.banger * bangersOnly +
        s.dirty * famFriendly +
        eraScore(s.year, state.era) +
        Math.random() * 0.5,
    };
  });
}

// Take songs in the given order until the gig is full. We keep scanning after a
// song doesn't fit, so a shorter song can still fill the gap at the end.
function pickSongs(ordered, targetMins) {
  const picked = [];
  let total = 0;
  for (const song of ordered) {
    if (total >= targetMins) break;
    if (total + songMins(song) <= targetMins + OVERSHOOT_MINS) {
      picked.push(song);
      total += songMins(song);
    }
  }
  return picked;
}

// Spread each set's songs: open and close on bangers, build through the middle,
// and drop the quiet songs / instrumentals in as evenly spaced breathers.
function orderSet(setSongs) {
  if (setSongs.length <= 2) return setSongs;

  const byEnergy = [...setSongs].sort((a, b) => b.banger - a.banger);
  const loud = byEnergy.filter((s) => s.vocals && !s.quiet);
  const closer = loud[0] || byEnergy[0];
  const opener = loud[1] || byEnergy.find((s) => s !== closer);

  const rest = byEnergy.filter((s) => s !== closer && s !== opener);
  const quiet = rest.filter((s) => s.quiet);
  const instrumental = rest.filter((s) => !s.quiet && !s.vocals);
  const normal = rest.filter((s) => !s.quiet && s.vocals).reverse(); // gentle build

  // alternate quiet / instrumental so two breathers don't sit side by side
  const breathers = [];
  while (quiet.length || instrumental.length) {
    if (quiet.length) breathers.push(quiet.shift());
    if (instrumental.length) breathers.push(instrumental.shift());
  }

  const middle = normal.slice();
  breathers.forEach((song, k) => {
    const idx = Math.round(((k + 1) * normal.length) / (breathers.length + 1));
    middle.splice(idx + k, 0, song);
  });

  return [opener, ...middle, closer];
}

export function buildSets(state) {
  const numSets = parseInt(state.numSets, 10) || 1;
  const target = resolveGigLength(state);
  const scored = scoreSongs(state);

  const ordered = state.randomSetlist
    ? shuffle(scored)
    : [...scored].sort((a, b) => b.score - a.score);

  const picked = pickSongs(ordered, target);

  // Deal into sets, always giving the next-best song to the shortest set
  const buckets = Array.from({ length: numSets }, () => []);
  [...picked]
    .sort((a, b) => b.banger - a.banger)
    .forEach((song) => {
      const shortest = buckets.reduce((m, b) =>
        totalMins(b) < totalMins(m) ? b : m
      );
      shortest.push(song);
    });

  return buckets.map(orderSet);
}
