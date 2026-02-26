import Header from "./components/Header";
import Scores from "./components/Scores";
import { HTML_RESULTS } from "./data";

function App() {

  const batchName = "Fake";
  return (
    <>
      <Header batchName={batchName} />

      <main className="scores-container">
        <Scores courseName="HTML" courseResults={HTML_RESULTS}></Scores>
      </main>
    </>
  );
}

export default App;
