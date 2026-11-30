import React, { useContext, useState, useCallback } from "react";
import { SetlistContext } from "../App";
import {
  buildSets,
  formatDuration,
  resolveGigLength,
  songMins,
  totalMins,
} from "../setlistLogic";

export default function SetList() {
  const { state, dispatch } = useContext(SetlistContext);
  const [sets, setSets] = useState(() => buildSets(state));
  const [drag, setDrag] = useState(null); // { setIdx, songIdx }

  const regenerate = useCallback(() => setSets(buildSets(state)), [state]);

  // move a song to (toSet, toIdx), where toIdx is its index in the final list
  function move(from, toSet, toIdx) {
    setSets((prev) => {
      const next = prev.map((s) => [...s]);
      const [song] = next[from.setIdx].splice(from.songIdx, 1);
      next[toSet].splice(Math.max(0, toIdx), 0, song);
      return next;
    });
  }

  function onDrop(e, setIdx, songIdx) {
    e.preventDefault();
    e.stopPropagation();
    if (drag) {
      // dropping on a row: take that row's position
      move(drag, setIdx, songIdx);
    }
    setDrag(null);
  }

  const allSongs = sets.flat();
  const target = resolveGigLength(state);

  return (
    <div className="setlist">
      <div className="setlist-sheet">
        <div className="setlist-title print-only">
          <h2>Colonel Spanky's Love Ensemble</h2>
        </div>
        {sets.map((set, setIdx) => (
          <section
            key={setIdx}
            className="set"
            onDragOver={(e) => drag && e.preventDefault()}
            onDrop={(e) => onDrop(e, setIdx, set.length - (drag && drag.setIdx === setIdx ? 1 : 0))}
          >
            <header className="set-header">
              <h3>Set {setIdx + 1}</h3>
              <span>
                {set.length} songs · {formatDuration(totalMins(set))}
              </span>
            </header>
            <ol>
              {set.map((song, songIdx) => (
                <li
                  key={song.name}
                  draggable
                  className={
                    drag && drag.setIdx === setIdx && drag.songIdx === songIdx
                      ? "dragging"
                      : ""
                  }
                  onDragStart={() => setDrag({ setIdx, songIdx })}
                  onDragEnd={() => setDrag(null)}
                  onDragOver={(e) => drag && e.preventDefault()}
                  onDrop={(e) => onDrop(e, setIdx, songIdx)}
                >
                  <span className="song-num">{songIdx + 1}</span>
                  <span className="song-name">{song.name}</span>
                  <span className="song-tags">
                    {song.quiet && <em>quiet</em>}
                    {!song.vocals && <em>no vocals</em>}
                    {song.length > 5 && <em>{song.length} min</em>}
                  </span>
                  <span className="song-move no-print">
                    <button
                      type="button"
                      aria-label={`Move ${song.name} up`}
                      disabled={songIdx === 0}
                      onClick={() =>
                        move({ setIdx, songIdx }, setIdx, songIdx - 1)
                      }
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      aria-label={`Move ${song.name} down`}
                      disabled={songIdx === set.length - 1}
                      onClick={() =>
                        move({ setIdx, songIdx }, setIdx, songIdx + 1)
                      }
                    >
                      ↓
                    </button>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <p className="summary">
        <strong>{allSongs.length}</strong> songs ·{" "}
        <strong>≈ {formatDuration(totalMins(allSongs))}</strong> including
        changeovers
        <span className="summary-sub">
          Target {formatDuration(target)} · drag songs (or use the arrows) to
          reorder
        </span>
      </p>

      <div className="actions no-print">
        <button className="btn primary" onClick={regenerate}>
          {state.randomSetlist ? "Shuffle again" : "Regenerate"}
        </button>
        <button className="btn" onClick={() => window.print()}>
          Print setlist
        </button>
        <button
          className="btn ghost"
          onClick={() => dispatch({ type: "SETLIST_GENERATED", payload: false })}
        >
          ← Back to form
        </button>
      </div>
    </div>
  );
}
