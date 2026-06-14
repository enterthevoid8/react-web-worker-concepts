self.onmessage = (event) => {
  const { total } = event.data;
  let sum = 0;

  for (let i = 1; i <= total; i++) {
    sum += i;

    if (i % Math.floor(total / 100) === 0) {
      self.postMessage({
        type: "progress",
        progress: Math.round((i / total) * 100),
      });
    }
  }

  self.postMessage({
    type: "done",
    result: sum,
  });
};
