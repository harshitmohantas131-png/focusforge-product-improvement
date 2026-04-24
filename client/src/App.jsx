import Dashboard from "./pages/Dashboard";
import "./index.css";
import FocusTimer from "./components/FocusTimer";

function App() {
  return (
    <div className="App">
      <FocusTimer/>
      <Dashboard />
    </div>
  );
}

export default App;
