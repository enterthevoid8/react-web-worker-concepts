import BasicWorkerExample from "./components/BasicWorkerExample";
import HeavyCalculationExample from "./components/HeavyCalculationExample";
import ProgressWorkerExample from "./components/ProgressWorkerExample";
import CancelWorkerExample from "./components/CancelWorkerExample";
import ErrorWorkerExample from "./components/ErrorWorkerExample";
import MultipleWorkersExample from "./components/MultipleWorkersExample";
import CustomHookExample from "./components/CustomHookExample";

function App() {
  return (
    <main className="app">
      <h1>React Web Worker Concepts</h1>
      <p className="intro">
        Web Workers run JavaScript on a background thread. They are useful for
        expensive CPU work so your UI stays responsive.
      </p>

      <section className="card">
        <h2>1. Basic message between React and worker</h2>
        <BasicWorkerExample />
      </section>

      <section className="card">
        <h2>2. Heavy calculation without blocking UI</h2>
        <HeavyCalculationExample />
      </section>

      <section className="card">
        <h2>3. Progress updates from worker</h2>
        <ProgressWorkerExample />
      </section>

      <section className="card">
        <h2>4. Cancel / terminate worker</h2>
        <CancelWorkerExample />
      </section>

      <section className="card">
        <h2>5. Error handling inside worker</h2>
        <ErrorWorkerExample />
      </section>

      <section className="card">
        <h2>6. Multiple workers in parallel</h2>
        <MultipleWorkersExample />
      </section>

      <section className="card">
        <h2>7. Reusable custom hook</h2>
        <CustomHookExample />
      </section>
    </main>
  );
}

export default App;
