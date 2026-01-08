import "./App.css";
import { useState } from "react";

function App() {
  const [message, setMessage] = useState("Greeting Message");

  const handleThaiClick = () => {
    setMessage("สวัสดี!");
  };

  const handleEnglishClick = () => {
    setMessage("Hi!");
  };

  const handleChineseClick = () => {
    setMessage("你好!");
  };

  return (
    <div className="App">
      <div className="greeting-container">{message}</div>
      <div className="buttons">
        <button onClick={handleThaiClick}>สวัสดี!</button>
        <button onClick={handleEnglishClick}>Hi!</button>
        <button onClick={handleChineseClick}>你好!</button>
      </div>
    </div>
  );
}

export default App;
