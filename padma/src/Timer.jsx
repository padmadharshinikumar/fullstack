import React, { useState, useEffect } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    console.log("Component Mounted ✅");

    let interval;

    if (running) {
      interval = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }

    return () => {
      clearInterval(interval);
      console.log("Cleanup / Unmounted ❌");
    };
  }, [running]);

  useEffect(() => {
    if (seconds !== 0) {
      console.log("Component Updated 🔄");
    }
  }, [seconds]);

  return (
    <div>
      <h2>Timer: {seconds} sec</h2>

      <button onClick={() => setRunning(!running)}>
        {running ? "Stop" : "Start"}
      </button>
    </div>
  );
}

export default Timer;