import { useRef, useState } from "react";

function ProgressWorkerExample() {
  const workerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Idle");
  const [result, setResult] = useState(null);

  function startTask() {
    workerRef.current?.terminate();

    workerRef.current = new Worker(
      new URL("../workers/progress.worker.js", import.meta.url),
      { type: "module" }
    );

    setProgress(0);
    setResult(null);
    setStatus("Running...");

    workerRef.current.onmessage = (event) => {
      if (event.data.type === "progress") {
        setProgress(event.data.progress);
      }

      if (event.data.type === "done") {
        setResult(event.data.result);
        setStatus("Done");
        workerRef.current.terminate();
      }
    };

    workerRef.current.postMessage({ total: 100000000 });
  }

  return (
    <div>
      <button onClick={startTask}>Start Task With Progress</button>
      <p>Status: {status}</p>
      <progress value={progress} max="100" /> {progress}%
      {result && <p>Result: {result}</p>}
    </div>
  );
}

export default ProgressWorkerExample;
