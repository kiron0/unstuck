function solve(input: string) {
  const [n, k, ...colour] = input.trim().split(/\s+/).map(Number)

  const count = new Int32Array(k + 1)
  let present = 0
  let left = 0
  let best = Infinity
  for (let right = 0; right < n; right++) {
    if (count[colour[right]]++ === 0) present++
    while (present === k) {
      best = Math.min(best, right - left + 1)
      if (--count[colour[left]] === 0) present--
      left++
    }
  }

  return best === Infinity ? -1 : best
}
