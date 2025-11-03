import CardContainer from "./components/CardContainer";
import exercisesData from "./data/exercises.json";
import "./App.css";

function App() {
  // Load exercises from JSON
  // Note: Static JSON imports are validated at build time and are synchronous
  const exercises = exercisesData.exercises || [];

  return (
    <div className="App">
      <CardContainer exercises={exercises} />
    </div>
  );
}

export default App;
