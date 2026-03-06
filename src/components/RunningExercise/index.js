import React, { useEffect, useState } from "react";

function formatTime(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export default function RunningExercise({ name, onBack }) {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]); // ✅ laps stored in this component

  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning]);

  function handleLap() {
    // ✅ saves current time to array
    setLaps((prev) => [...prev, formatTime(seconds)]);
  }

  function handleReset() {
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
  }

return (
  <div style={{ width: "100%" }}>
      <h2 style={{ marginTop: 0 }}>{name}</h2>

      <div style={{ fontSize: 42, fontWeight: 700, margin: "12px 0" }}>
        {formatTime(seconds)}
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button onClick={() => setIsRunning(true)}>Start</button>
        <button onClick={() => setIsRunning(false)}>Pause</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleLap} disabled={!isRunning}>
          Lap
        </button>
        <button onClick={onBack}>Back</button>
      </div>

      <div style={{ marginTop: 18 }}>
        <h3 style={{ marginBottom: 8 }}>Laps</h3>

        {/* ✅ laps displayed with map */}
        {laps.length === 0 ? (
          <p>No laps yet.</p>
        ) : (
          <ol style={{ marginTop: 0 }}>
            {laps.map((lapTime, index) => (
              <li key={`${lapTime}-${index}`}>
                Lap {index + 1}: {lapTime}
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}