function solve(input: string) {
  const [[n], recipes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const counts = new Int32Array(n + 1)
  for (const times of recipes) {
    counts[Math.min(times, n)]++
  }

  let h = n
  let total = counts[n]
  while (total < h) {
    h--
    total += counts[h]
  }

  return String(h)
}
