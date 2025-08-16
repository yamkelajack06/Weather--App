import { useState } from "react";

export default function InputField() {
  const [currentCity, setCurrentCity] = useState("");
  const handleSetCurrentCity = (e) => {
    setCurrentCity(e.target.value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted");
  };
  return (
    <div>
      <h3>City/Town: {currentCity}</h3>
      <form action="#" id="cityInputForm" onSubmit={handleSubmit}>
        <input id="citySearch" />
        <button type="submit" onClick={handleSetCurrentCity}>
          Submit
        </button>
      </form>
    </div>
  );
}
