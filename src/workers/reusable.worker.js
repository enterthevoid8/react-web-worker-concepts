function factorial(number) {
  if (number < 0) {
    throw new Error("Cannot calculate factorial of a negative number");
  }

  let result = 1n;

  for (let i = 2n; i <= BigInt(number); i++) {
    result *= i;
  }

  return result.toString();
}

self.onmessage = (event) => {
  try {
    const { number } = event.data;
    const result = factorial(number);

    self.postMessage({
      ok: true,
      result,
    });
  } catch (error) {
    self.postMessage({
      ok: false,
      error: error.message,
    });
  }
};
