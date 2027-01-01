function solve(input: string) {
  const [[n, m, k], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (k * (m + n) > 3000000) throw new Error("Too many rides for this way")
  let ways = Array.from({ length: n + 1 }, (_, town) => Number(town === 1))
  let trips = 0
  for (let ride = 1; ride <= k; ride++) {
    const next = new Array<number>(n + 1).fill(0)
    for (const [a, b] of lines) next[b] = (next[b] + ways[a]) % 1000000007
    ways = next
    trips = (trips + ways[n]) % 1000000007
  }
  return String(trips)
}
