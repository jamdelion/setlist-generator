import React, { useContext } from "react";
import { SetlistContext } from "../App";
import { MIN_CUSTOM_MINS, MAX_CUSTOM_MINS } from "../setlistLogic";

export default function GigLengthFilter() {
  const { state, dispatch } = useContext(SetlistContext);

  return (
    <fieldset className="field">
      <legend>Gig length</legend>
      <select
        name="gig-length"
        value={state.gigLength}
        onChange={(e) =>
          dispatch({ type: "GIG_LENGTH_CHANGED", payload: e.target.value })
        }
      >
        <option value="30">30 minutes</option>
        <option value="45">45 minutes</option>
        <option value="60">1 hour</option>
        <option value="90">90 minutes</option>
        <option value="120">2 hours</option>
        <option value="other">Other…</option>
      </select>
      {state.gigLength === "other" && (
        <label className="field-inline">
          <input
            type="number"
            inputMode="numeric"
            min={MIN_CUSTOM_MINS}
            max={MAX_CUSTOM_MINS}
            step="5"
            value={state.customGigLength}
            onChange={(e) =>
              dispatch({
                type: "CUSTOM_GIG_LENGTH_CHANGED",
                payload: e.target.value,
              })
            }
            aria-label="Custom gig length in minutes"
          />
          <span>minutes</span>
        </label>
      )}
    </fieldset>
  );
}
