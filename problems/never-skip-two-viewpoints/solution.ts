function solve(input: string) {
  const [, scores] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  function possible(average: number) {
    let stop = 0
    let skip = 0
    for (const score of scores) {
      const best = Math.max(stop, skip)
      skip = stop
      stop = best + 1000 * score - average
    }
    return Math.max(stop, skip) >= 0
  }

  let low = 0
  let high = 1000 * 1000000 + 1
  while (high - low > 1) {
    const middle = Math.floor((low + high) / 2)
    if (possible(middle)) low = middle
    else high = middle
  }

  return String(low)
}
