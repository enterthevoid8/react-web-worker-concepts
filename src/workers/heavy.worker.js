function countPrimes(limit) {
  let count = 0;

  for (let number = 2; number <= limit; number++) {
    let isPrime = true;

    for (let divisor = 2; divisor * divisor <= number; divisor++) {
      if (number % divisor === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) count++;
  }

  return count;
}

self.onmessage = (event) => {
  const { limit } = event.data;
  const startedAt = performance.now();

  const primeCount = countPrimes(limit);

  const finishedAt = performance.now();

  self.postMessage({
    limit,
    primeCount,
    timeMs: Math.round(finishedAt - startedAt),
  });
};
