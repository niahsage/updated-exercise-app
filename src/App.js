import React, { useState } from "react";
import "./App.css";

import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";
import RunningExercise from "./components/RunningExercise";

const EXERCISES = [
  { name: "Push Ups", type: "repetition" },
  { name: "Bicycling", type: "duration" },
  { name: "Jumping Jacks", type: "repetition" },
  { name: "Running", type: "duration" },
  { name: "Sit Ups", type: "repetition" },
];

export default function App() {
  const [selectedExercise, setSelectedExercise] = useState(null);

  // MENU SCREEN
  if (!selectedExercise) {
    return (
      <div className="page">
        <div className="screen">
          <h1 className="title">Exercise Tracker</h1>
          <p className="label">Select an exercise:</p>

          <div className="menu">
            {EXERCISES.map((ex) => (
              <button
                key={ex.name}
                className="menuBtn"
                onClick={() => setSelectedExercise(ex)}
              >
                {ex.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // REPETITION SCREEN
  if (selectedExercise.type === "repetition") {
    return (
      <div className="page">
        <div className="screen">
          <RepetitionExercise
            name={selectedExercise.name}
            onBack={() => setSelectedExercise(null)}
          />
        </div>
      </div>
    );
  }

  // DURATION SCREEN
  if (selectedExercise.type === "duration") {
    const isRunning = selectedExercise.name?.toLowerCase().trim() === "running";

    if (isRunning) {
      return (
        <div className="page">
          <div className="screen">
            <RunningExercise
              name={selectedExercise.name}
              onBack={() => setSelectedExercise(null)}
            />
          </div>
        </div>
      );
    }

    return (
      <div className="page">
        <div className="screen">
          <DurationExercise
            name={selectedExercise.name}
            onBack={() => setSelectedExercise(null)}
          />
        </div>
      </div>
    );
  }

  // Fallback (should never hit)
  return null;
}