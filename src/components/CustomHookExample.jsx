import { useMemo, useState } from "react";
import useWorker from "../hooks/useWorker";

function CustomHookExample() {
  const [number, setNumber] = useState(50);

  const workerUrl = useMemo(
    () => new URL("../workers/reusable.worker.js", import.meta.url),
    []
  );

  const { data, error, status, postMessage, terminate } = useWorker(workerUrl);

  return (
    <div>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />

      <button onClick={() => postMessage({ number: Number(number) })}>
        Calculate Factorial In Worker
      </button>

      <button onClick={terminate}>Terminate</button>

      <p>Status: {status}</p>
      {error && <p>Error: {error}</p>}
      {data && <pre className="result">{data}</pre>}
    </div>
  );
}

export default CustomHookExample;
