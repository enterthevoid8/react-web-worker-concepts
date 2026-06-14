import { useEffect, useRef, useState } from "react";

function useWorker(workerUrl) {
  const workerRef = useRef(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState("Idle");

  useEffect(() => {
    workerRef.current = new Worker(workerUrl, { type: "module" });

    workerRef.current.onmessage = (event) => {
      if (event.data.ok === false) {
        setError(event.data.error);
        setStatus("Error");
      } else {
        setData(event.data.result ?? event.data);
        setStatus("Success");
      }
    };

    workerRef.current.onerror = (event) => {
      setError(event.message);
      setStatus("Error");
    };

    return () => {
      workerRef.current.terminate();
    };
  }, [workerUrl]);

  function postMessage(message) {
    setData(null);
    setError(null);
    setStatus("Running");
    workerRef.current.postMessage(message);
  }

  function terminate() {
    workerRef.current.terminate();
    setStatus("Terminated");
  }

  return { data, error, status, postMessage, terminate };
}

export default useWorker;
