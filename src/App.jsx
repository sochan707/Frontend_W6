import Header from "./components/Header";
import Scores from "./components/Scores";
import { ENGLISH_RESULTS, HTML_RESULTS, JAVA_RESULTS, PYTHON_RESULTS } from "./data";

function App() {

  const batchName = "Fake";
  return (
    <>
      <Header batchName={batchName} />

      <main className="scores-container">
        <Scores courseName="HTML" courseResults={HTML_RESULTS}></Scores>
        <Scores courseName="JAVA" courseResults={JAVA_RESULTS}></Scores>
        <Scores courseName="PYTHON" courseResults={PYTHON_RESULTS}></Scores>
        <Scores courseName="ENGLISH" courseResults={ENGLISH_RESULTS}></Scores>
      </main>
    </>
  );
}

export default App;
