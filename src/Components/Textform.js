import React, { useState } from 'react';

export default function Textform(props) {

  const [text, setText] = useState('');
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const handalUpClick = () => setText(text.toUpperCase());
  const handalLoClick = () => setText(text.toLowerCase());
  const handalClearClick = () => setText('');
  const handalOnChange = (event) => setText(event.target.value);

  const handleExtraSpaces = () => {
    setText(text.split(/[ ]+/).join(" "));
  };

  const handleSentenceCase = () => {
    let newText = text.toLowerCase();
    setText(newText.charAt(0).toUpperCase() + newText.slice(1));
  };

  const handleCapitalizedCase = () => {
    setText(
      text
        .toLowerCase()
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    );
  };

  const handleAlternatingCase = () => {
    let newText = "";
    for (let i = 0; i < text.length; i++) {
      newText += i % 2 === 0 ? text[i].toLowerCase() : text[i].toUpperCase();
    }
    setText(newText);
  };

  const handleTitleCase = () => {
    setText(
      text
        .toLowerCase()
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    );
  };

  const handleInverseCase = () => {
    let newText = "";
    for (let char of text) {
      newText += char === char.toUpperCase()
        ? char.toLowerCase()
        : char.toUpperCase();
    }
    setText(newText);
  };

  /* ✅ FIXED COPY FUNCTION (NO ERROR) */
  const handleCopy = () => {
    const textArea = document.getElementById("mybox");
    textArea.select();
    textArea.setSelectionRange(0, 99999); // for mobile
    document.execCommand("copy");
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "textutils.txt";
    element.click();
  };

  return (
    <>
      <div className={`container p-4 rounded ${isDark ? "bg-dark text-light" : "bg-light text-dark"}`}>

        <div className="d-flex justify-content-end mb-2">
          <button
            onClick={toggleTheme}
            className={`btn btn-sm ${isDark ? "btn-outline-light" : "btn-outline-dark"}`}
            title="Toggle Theme"
          >
            {isDark ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        <div className="mb-3">
          <h1>{props.heading}</h1>

          <textarea
            id="mybox"
            className={`form-control border-0 ${isDark ? "bg-secondary text-light" : "bg-white text-dark"}`}
            value={text}
            onChange={handalOnChange}
            rows="8"
          ></textarea>
        </div>

        <div>
          <button className={`btn mx-2 my-1 ${isDark ? "btn-outline-light" : "btn-outline-dark"}`} onClick={handalUpClick}>In Uppercase</button>
          <button className={`btn mx-2 my-1 ${isDark ? "btn-outline-light" : "btn-outline-dark"}`} onClick={handalLoClick}>In Lowercase</button>
          <button className={`btn mx-2 my-1 ${isDark ? "btn-outline-light" : "btn-outline-dark"}`} onClick={handleExtraSpaces}>Remove Extra Spaces</button>
          <button className={`btn mx-2 my-1 ${isDark ? "btn-outline-light" : "btn-outline-dark"}`} onClick={handleSentenceCase}>Sentence Case</button>
          <button className={`btn mx-2 my-1 ${isDark ? "btn-outline-light" : "btn-outline-dark"}`} onClick={handleCapitalizedCase}>Capitalized Case</button>
          <button className={`btn mx-2 my-1 ${isDark ? "btn-outline-light" : "btn-outline-dark"}`} onClick={handleAlternatingCase}>Alternating Case</button>
          <button className={`btn mx-2 my-1 ${isDark ? "btn-outline-light" : "btn-outline-dark"}`} onClick={handleTitleCase}>Title Case</button>
          <button className={`btn mx-2 my-1 ${isDark ? "btn-outline-light" : "btn-outline-dark"}`} onClick={handleInverseCase}>Inverse Case</button>
          <br/>
          <button className="btn btn-outline-success mx-2 my-1" onClick={handleCopy}>Copy</button>
          <button className="btn btn-outline-warning mx-2 my-1" onClick={handleDownload}>Download</button>
          <button className="btn btn-outline-danger mx-2 my-1" onClick={handalClearClick}>Clear</button>
        </div>
      </div>

      <div className={`container my-3 p-4 rounded ${isDark ? "bg-dark text-light" : "bg-light text-dark"}`}>
        <h1>Your Text Summary</h1>

        <p>{text.trim() === "" ? 0 : text.trim().split(/\s+/).length} Words and {text.length} Characters</p>

        <p>{0.008 * (text.trim() === "" ? 0 : text.trim().split(/\s+/).length)} Minutes to read</p>

        <h2>Preview</h2>
        <p className={`p-2 rounded ${isDark ? "bg-secondary" : "bg-white"}`}>
          {text.length > 0 ? text : "Nothing to preview"}
        </p>
      </div>
    </>
  );
}