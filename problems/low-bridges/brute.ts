function solve(input: string) {
  const [[n, m, q], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (q * (n + m) > 5000000) throw new Error("Too many trucks for this way")
  const roads: number[][][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b, c] of lines.slice(0, m)) {
    roads[a].push([b, c])
    roads[b].push([a, c])
  }
  return lines
    .slice(m)
    .map(([start, height]) => {
      const seen = new Set([start])
      for (const town of seen) {
        for (const [other, bridge] of roads[town]) if (height <= bridge) seen.add(other)
      }
      return seen.size
    })
    .join("\n")
}
