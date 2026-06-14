import { useRef, useState } from "react";

function ErrorWorkerExample() {
  const workerRef = useRef(null);
  const [status, setStatus] = useState("Idle");

  function runWorker(shouldFail) {
    workerRef.current?.terminate();

    workerRef.current = new Worker(
      new URL("../workers/error.worker.js", import.meta.url),
      { type: "module" }
    );

    setStatus("Running...");

    workerRef.current.onmessage = (event) => {
      setStatus(event.data.message);
      workerRef.current.terminate();
    };

    workerRef.current.onerror = (error) => {
      setStatus(`Error caught in React: ${error.message}`);
      workerRef.current.terminate();
    };

    workerRef.current.postMessage({ shouldFail });
  }

  return (
    <div>
      <button onClick={() => runWorker(false)}>Run Successfully</button>
      <button onClick={() => runWorker(true)}>Throw Worker Error</button>
      <p>{status}</p>
    </div>
  );
}

export default ErrorWorkerExample;
