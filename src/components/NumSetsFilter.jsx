import React, { useContext } from "react";
import { SetlistContext } from "../App";

const NUM_OF_SETS = [1, 2, 3];

export default function NumSetsFilter() {
  const { state, dispatch } = useContext(SetlistContext);

  return (
    <fieldset className="field">
      <legend>Number of sets</legend>
      <div className="segmented" role="radiogroup">
        {NUM_OF_SETS.map((num) => (
          <label key={num} className={state.numSets === num ? "on" : ""}>
            <input
              type="radio"
              name="num-sets"
              value={num}
              checked={state.numSets === num}
              onChange={() =>
                dispatch({ type: "NUM_SETS_CHANGED", payload: num })
              }
            />
            {num}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
