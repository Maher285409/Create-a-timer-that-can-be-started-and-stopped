import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(300);
  const intervalRef = useRef(null);

  const startTimer = () => {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setTime((prev) => {
        if (prev === 0) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setTime(300);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="app">
      <div className="card">
        <h1 className="timer">{formatTime(time)}</h1>

        <div className="buttons">
          <button className="start" onClick={startTimer}>Start</button>
          <button className="stop" onClick={stopTimer}>Stop</button>
          <button className="reset" onClick={resetTimer}>Reset</button>
        </div>
      </div>
    </div>
  );
}

export default App;
