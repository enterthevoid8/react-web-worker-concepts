self.onmessage = (event) => {
  const { shouldFail } = event.data;

  if (shouldFail) {
    throw new Error("Intentional worker error. Something went wrong in background thread.");
  }

  self.postMessage({
    message: "Worker finished successfully",
  });
};
