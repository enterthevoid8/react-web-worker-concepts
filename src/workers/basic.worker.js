self.onmessage = (event) => {
  const message = event.data;

  self.postMessage({
    text: `Worker received: ${message}`,
    time: new Date().toLocaleTimeString(),
  });
};
