import { useRef, useState } from "react";

function MultipleWorkersExample() {
  const workersRef = useRef([]);
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("Idle");

  function startParallelWorkers() {
    workersRef.current.forEach((worker) => worker.terminate());
    workersRef.current = [];
    setResults([]);
    setStatus("Running 3 workers in parallel...");

    const limits = [200000, 250000, 300000];

    limits.forEach((limit, index) => {
      const worker = new Worker(
        new URL("../workers/heavy.worker.js", import.meta.url),
        { type: "module" }
      );

      worker.onmessage = (event) => {
        setResults((oldResults) => [
          ...oldResults,
          { worker: index + 1, ...event.data },
        ]);

        worker.terminate();
      };

      worker.postMessage({ limit });
      workersRef.current.push(worker);
    });
  }

  function stopAllWorkers() {
    workersRef.current.forEach((worker) => worker.terminate());
    workersRef.current = [];
    setStatus("All workers stopped");
  }

  return (
    <div>
      <button onClick={startParallelWorkers}>Start Parallel Workers</button>
      <button onClick={stopAllWorkers}>Stop All Workers</button>
      <p>{results.length === 3 ? "All workers finished" : status}</p>
      <pre className="result">{JSON.stringify(results, null, 2)}</pre>
    </div>
  );
}

export default MultipleWorkersExample;
