import React from "react";
import RandomVerse from "./components/RandomVerse";
import SpecificVerse from "./components/SpecificVerse";

const App: React.FC = () => {
  return (
    <div style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h1>Bible Verse App</h1>
      <RandomVerse />
      <SpecificVerse />
    </div>
  );
};

export default App;
