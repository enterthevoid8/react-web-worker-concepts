# React Web Worker Concepts

A Vite + React project demonstrating common Web Worker concepts.

## Run

```bash
npm install
npm run dev
```

## Concepts covered

1. Basic `postMessage` / `onmessage`
2. Heavy CPU calculation without blocking React UI
3. Progress updates from worker to React
4. Cancelling work using `worker.terminate()`
5. Error handling with `worker.onerror`
6. Multiple workers running in parallel
7. Reusable `useWorker` custom hook

## Key idea

A Web Worker runs JavaScript in a background thread.

React/main thread:

```js
const worker = new Worker(new URL("./worker.js", import.meta.url), {
  type: "module",
});

worker.postMessage(data);
worker.onmessage = (event) => console.log(event.data);
worker.terminate();
```

Worker file:

```js
self.onmessage = (event) => {
  const data = event.data;
  self.postMessage(result);
};
```

Use Web Workers for CPU-heavy tasks, not for DOM work. Workers cannot directly access the DOM.
