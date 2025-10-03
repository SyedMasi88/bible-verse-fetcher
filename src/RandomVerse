import React, { useState } from "react";

const RandomVerse: React.FC = () => {
  const [verse, setVerse] = useState<string>("");

  const fetchRandomVerse = async () => {
    try {
      const response = await fetch(
        "https://labs.bible.org/api/?passage=random&type=json"
      );
      const data = await response.json();
      const verseText = data.map((v: any) => `${v.bookname} ${v.chapter}:${v.verse} - ${v.text}`).join("\n");
      setVerse(verseText);
    } catch (error) {
      console.error(error);
      setVerse("Error fetching verse.");
    }
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>Random Verse</h2>
      <button onClick={fetchRandomVerse} style={{ marginBottom: "10px" }}>
        Get Random Verse
      </button>
      <pre>{verse}</pre>
    </div>
  );
};

export default RandomVerse;
