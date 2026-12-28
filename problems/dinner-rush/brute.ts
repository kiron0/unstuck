function solve(input: string) {
  const [[n], times, ...rules] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const start = Array<number>(n + 1).fill(0)
  for (let round = 0; round <= n; round++) {
    let changed = false
    for (const [a, b] of rules) {
      if (start[b] < start[a] + times[a - 1]) {
        start[b] = start[a] + times[a - 1]
        changed = true
      }
    }
    if (!changed) return Math.max(...times.map((time, i) => start[i + 1] + time))
  }
  return -1
}
