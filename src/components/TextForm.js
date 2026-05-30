import React from "react";
import { useState } from "react";

export default function TextForm() {
  const upclick = () => {
    let newText = Text.toUpperCase();
    setText(newText);
  };
  const lowerclick = () => {
    let newText = Text.toLowerCase();
    setText(newText);
  };
  const Clearclick = () => {
    let newText = "";
    setText(newText);
  };
  const Clearspace = () => {
    let newText = Text.replace(/\s+/g, " ").trim();
    setText(newText);
  };
  const onChange = (event) => {
    console.log("on change");
    setText(event.target.value);
  };
  const [Text, setText] = useState('');

  return (
    <div className="container">
      <div className="mb-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label">
          <h1 className="mx-10">TEXT UTILITY APP</h1>
        </label>
        <textarea
          className="form-control"
          id="exampleFormControlTextarea1"
          value={Text}
          onChange={onChange}
          rows="3"
        ></textarea>
      </div>
      <button type="button" onClick={upclick} className="btn btn-primary mx-2">
        Upper
      </button>
      <button
        type="button"
        onClick={lowerclick}
        className="btn btn-primary mx-2"
      >
        Lower
      </button>
      <button
        type="button"
        onClick={Clearclick}
        className="btn btn-primary mx-2"
      >
        Clear
      </button>
      <button
        type="button"
        onClick={Clearspace}
        className="btn btn-primary mx-2"
      >
        Clear Extra Space
      </button>  
      <div className="container my-5">
        <h2>Text Summary</h2>
        <p>
          {Text.split(" ").length} Words {Text.length} Characters
        </p>
        <h2>Preview</h2>
        {Text}
      </div>
    </div>
  );
}
