import { useRef, useState } from "react";

function CancelWorkerExample() {
  const workerRef = useRef(null);
  const [status, setStatus] = useState("Idle");

  function startLongTask() {
    workerRef.current?.terminate();

    workerRef.current = new Worker(
      new URL("../workers/progress.worker.js", import.meta.url),
      { type: "module" }
    );

    setStatus("Running long task...");

    workerRef.current.onmessage = (event) => {
      if (event.data.type === "progress") {
        setStatus(`Running... ${event.data.progress}%`);
      }

      if (event.data.type === "done") {
        setStatus("Completed");
        workerRef.current.terminate();
      }
    };

    workerRef.current.postMessage({ total: 300000000 });
  }

  function cancelTask() {
    workerRef.current?.terminate();
    workerRef.current = null;
    setStatus("Cancelled by terminate()");
  }

  return (
    <div>
      <button onClick={startLongTask}>Start Long Task</button>
      <button onClick={cancelTask}>Cancel Worker</button>
      <p>{status}</p>
    </div>
  );
}

export default CancelWorkerExample;
