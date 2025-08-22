import React from "react";
import Entry from "./Entry";
import emojipedia from "../emojipedia";

function createEntry(emojit) {
  return (
    <Entry
      key={emojit.id}
      emoji={emojit.emoji}
      name={emojit.name}
      meaning1={emojit.meaning}
    />
  );
}

function App() {
  return (
    <div>
      <h1>
        <span>emojipedia</span>
      </h1>

      <dl className="dictionary">{emojipedia.map(createEntry)}</dl>
    </div>
  );
}

export default App;
