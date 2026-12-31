function solve(input: string) {
  const [[n], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many villages for this way")
  const links: number[][][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b, steep] of roads) {
    links[a].push([b, steep])
    links[b].push([a, steep])
  }
  let total = 0
  for (let start = 1; start <= n; start++) {
    const walk = [[start, 0, 0]]
    for (const [village, from, effort] of walk) {
      if (village > start) total += effort
      for (const [next, steep] of links[village]) {
        if (next !== from) walk.push([next, village, Math.max(effort, steep)])
      }
    }
  }
  return String(total)
}
