import React, { useReducer, createContext } from "react";
import SpankyLogo from "./spanky_transparent.png";
import "./App.css";
import GigLengthFilter from "./components/GigLengthFilter";
import NumSetsFilter from "./components/NumSetsFilter";
import FriendlySlider from "./components/FriendlySlider";
import KnownTunesFilter from "./components/KnownTunesFilter";
import SetList from "./components/SetList";
import VibeFilter from "./components/VibeFilter";
import EraFilter from "./components/EraFilter";

const initialState = {
  gigLength: 90,
  customGigLength: 75,
  numSets: 1,
  vibe: "Chilled",
  famFriendly: 0, // -5, 0 or 5
  bangersOnly: 1,
  setlistGenerated: false,
  era: "1995",
  randomSetlist: false,
};

function setlistReducer(state, action) {
  switch (action.type) {
    case "GIG_LENGTH_CHANGED":
      return { ...state, gigLength: action.payload };
    case "CUSTOM_GIG_LENGTH_CHANGED":
      return { ...state, customGigLength: action.payload };
    case "NUM_SETS_CHANGED":
      return { ...state, numSets: action.payload };
    case "VIBE_CHANGED":
      return { ...state, vibe: action.payload };
    case "FAM_FRIENDLY_CHANGED":
      return { ...state, famFriendly: action.payload };
    case "BANGERS_ONLY_CHANGED":
      return { ...state, bangersOnly: action.payload };
    case "ERA_CHANGED":
      return { ...state, era: action.payload };
    case "SETLIST_GENERATED":
      return { ...state, setlistGenerated: action.payload };
    case "RANDOM_SETLIST_WANTED":
      return { ...state, randomSetlist: action.payload };
    default:
      return state;
  }
}

export const SetlistContext = createContext();

function App() {
  const [state, dispatch] = useReducer(setlistReducer, initialState);

  const generate = (random) => {
    dispatch({ type: "RANDOM_SETLIST_WANTED", payload: random });
    dispatch({ type: "SETLIST_GENERATED", payload: true });
  };

  return (
    <div className="App">
      <main className="App-container">
        <header className="App-header no-print">
          <img src={SpankyLogo} className="App-logo" alt="Colonel Spanky's Love Ensemble" />
          <h1>Setlist Generator</h1>
          <p className="tagline">Build tonight's set in a few clicks.</p>
        </header>

        <SetlistContext.Provider value={{ state, dispatch }}>
          {state.setlistGenerated ? (
            <SetList />
          ) : (
            <>
              <form className="App-form" onSubmit={(e) => e.preventDefault()}>
                <GigLengthFilter />
                <NumSetsFilter />
                <VibeFilter />
                <EraFilter />
                <KnownTunesFilter />
                <FriendlySlider />
              </form>
              <div className="actions">
                <button className="btn primary" onClick={() => generate(false)}>
                  Generate setlist
                </button>
                <button className="btn" onClick={() => generate(true)}>
                  Surprise me (random)
                </button>
              </div>
            </>
          )}
        </SetlistContext.Provider>
      </main>
    </div>
  );
}

export default App;

// A copy of songs with probability weightings. These weightings are adjusted by each filter.
// Then put the songs in an list with the higher weighted songs in the list multiple times, then random choice from there. Myabe have an "obligatory" flag which guarantees that those songs will be included (also feature - random setlist with song requests accommodated).

//  each filter has a number on a scale for each option, each song has a score for each factor too, and they are multiplied together, added to the song's "total score", and then the top whatever of these songs are put in the setlist

// then will have to order those songs appropriately
