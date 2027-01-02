function solve(input: string) {
  const [[n, a, b], days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many stretches for this way")
  let count = 0
  for (let first = 0; first < n; first++) {
    let coldest = Infinity
    let warmest = -Infinity
    for (let last = first; last < n; last++) {
      coldest = Math.min(coldest, days[last])
      warmest = Math.max(warmest, days[last])
      if (coldest === a && warmest === b) count++
    }
  }
  return count
}
