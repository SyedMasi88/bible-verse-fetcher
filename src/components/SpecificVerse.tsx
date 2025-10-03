import React, { useState } from "react";

const SpecificVerse: React.FC = () => {
  const [verse, setVerse] = useState<string>("");
  const [input, setInput] = useState<string>("John 3:16");

  const fetchSpecificVerse = async () => {
    try {
      const formattedInput = input.replace(" ", "+");
      const response = await fetch(
        `https://labs.bible.org/api/?passage=${formattedInput}&type=json`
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
      <h2>Specific Verse</h2>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="e.g., John 3:16"
        style={{ marginRight: "10px" }}
      />
      <button onClick={fetchSpecificVerse}>Get Verse</button>
      <pre>{verse}</pre>
    </div>
  );
};

export default SpecificVerse;
