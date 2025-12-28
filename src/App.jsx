import FetchRecipes from "./components/FetchRecipes";
import Timer from "./components/Timer";
import ResetTimer from "./components/ResetTimer";
import OddTimer from "./components/OddTimer";
import EvenTimer from "./components/EvenTimer";

function App() {
  return (
    <div className="space-y-8 p-4">
      <FetchRecipes />
      <Timer />
      <ResetTimer />
      <OddTimer />
      <EvenTimer />
    </div>
  );
}

export default App;
