import { useEffect, useRef, useState } from "react";

function BasicWorkerExample() {
  const workerRef = useRef(null);
  const [reply, setReply] = useState("No message yet");

  useEffect(() => {
    workerRef.current = new Worker(
      new URL("../workers/basic.worker.js", import.meta.url),
      { type: "module" }
    );

    workerRef.current.onmessage = (event) => {
      setReply(`${event.data.text} at ${event.data.time}`);
    };

    return () => {
      workerRef.current.terminate();
    };
  }, []);

  function sendMessage() {
    workerRef.current.postMessage("Hello from React");
  }

  return (
    <div>
      <button onClick={sendMessage}>Send Message To Worker</button>
      <p>{reply}</p>
    </div>
  );
}

export default BasicWorkerExample;
