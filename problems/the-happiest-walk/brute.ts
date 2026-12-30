function solve(input: string) {
  const [[n], joys, ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many places for this way")
  const roads: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of paths) {
    roads[a].push(b)
    roads[b].push(a)
  }
  let sum = -Infinity
  let count = 0
  for (let start = 1; start <= n; start++) {
    const seen = new Set([start])
    const walks = [[start, joys[start - 1], 1]]
    for (const [place, total, places] of walks) {
      if (total > sum || (total === sum && places < count)) [sum, count] = [total, places]
      for (const next of roads[place]) {
        if (seen.has(next)) continue
        seen.add(next)
        walks.push([next, total + joys[next - 1], places + 1])
      }
    }
  }
  return `${sum} ${count}`
}
