import { useRef, useState } from "react";

function HeavyCalculationExample() {
  const workerRef = useRef(null);
  const [limit, setLimit] = useState(300000);
  const [status, setStatus] = useState("Idle");
  const [result, setResult] = useState(null);
  const [clicks, setClicks] = useState(0);

  function startWorkerCalculation() {
    workerRef.current?.terminate();

    workerRef.current = new Worker(
      new URL("../workers/heavy.worker.js", import.meta.url),
      { type: "module" }
    );

    setStatus("Calculating in worker...");
    setResult(null);

    workerRef.current.onmessage = (event) => {
      setResult(event.data);
      setStatus("Done");
      workerRef.current.terminate();
    };

    workerRef.current.postMessage({ limit: Number(limit) });
  }

  return (
    <div>
      <p>
        Try clicking the counter while calculation is running. The UI still
        responds because the heavy work is in the worker.
      </p>

      <input
        type="number"
        value={limit}
        onChange={(e) => setLimit(e.target.value)}
      />

      <button onClick={startWorkerCalculation}>Start Heavy Calculation</button>
      <button onClick={() => setClicks((value) => value + 1)}>
        UI Click Test: {clicks}
      </button>

      <p className="status">{status}</p>

      {result && (
        <pre className="result">{JSON.stringify(result, null, 2)}</pre>
      )}
    </div>
  );
}

export default HeavyCalculationExample;
