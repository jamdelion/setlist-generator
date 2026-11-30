import React, { useContext } from "react";
import { SetlistContext } from "../App";

const LABELS = { "-5": "Filthy", 0: "Anything goes", 5: "Family friendly" };

export default function FriendlySlider() {
  const { state, dispatch } = useContext(SetlistContext);
  return (
    <fieldset className="field">
      <legend>Family friendly?</legend>
      <input
        type="range"
        id="family-friendly"
        min="-5"
        max="5"
        step="5"
        value={state.famFriendly}
        onChange={(e) =>
          dispatch({
            type: "FAM_FRIENDLY_CHANGED",
            payload: Number(e.target.value),
          })
        }
      />
      <p className="field-value">{LABELS[state.famFriendly]}</p>
    </fieldset>
  );
}
