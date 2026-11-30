import React, { useContext } from "react";
import { SetlistContext } from "../App";

const LABELS = {
  1: "Rogue tunes welcome",
  2: "A few curveballs",
  3: "Balanced",
  4: "Mostly bangers",
  5: "Bangers only",
};

export default function KnownTunesFilter() {
  const { state, dispatch } = useContext(SetlistContext);
  return (
    <fieldset className="field">
      <legend>Bangers only?</legend>
      <input
        type="range"
        id="known-tunes"
        min="1"
        max="5"
        step="1"
        value={state.bangersOnly}
        onChange={(e) =>
          dispatch({
            type: "BANGERS_ONLY_CHANGED",
            payload: Number(e.target.value),
          })
        }
      />
      <p className="field-value">{LABELS[state.bangersOnly]}</p>
    </fieldset>
  );
}
