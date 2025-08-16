import { useState } from "react";

//Everything works as expected now
export default function InputField() {
  const [text, setText] = useState("");
  const [currentCity, setCurrentCity] = useState("N/A");

  const handleSetText = (e) => {
    setText(e.target.value);
    console.log("City: ", e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setCurrentCity(text); // save the typed city on submit
    console.log("Form submitted!");
    console.log(`This is the current city now ${currentCity}`);
    console.log(`Text is now ${text}`);
  };

  return (
    <div>
      <h3>City/Town: {currentCity}</h3>
      <form action="#" id="cityInputForm" onSubmit={handleSubmit}>
        <input
          id="citySearch"
          placeholder="Type city..."
          value={text}
          onChange={handleSetText}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
