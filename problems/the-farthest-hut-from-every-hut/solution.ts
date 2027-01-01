function solve(input: string) {
  const [[n], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const near: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of paths) {
    near[a].push(b)
    near[b].push(a)
  }

  function distancesFrom(start: number) {
    const distances = new Int32Array(n + 1).fill(-1)
    const waiting = [start]
    distances[start] = 0
    for (const hut of waiting) {
      for (const next of near[hut]) {
        if (distances[next] >= 0) continue
        distances[next] = distances[hut] + 1
        waiting.push(next)
      }
    }
    return distances
  }

  function farthest(distances: Int32Array) {
    return distances.reduce((best, distance, hut) => (distance > distances[best] ? hut : best), 0)
  }

  const first = farthest(distancesFrom(1))
  const fromFirst = distancesFrom(first)
  const fromSecond = distancesFrom(farthest(fromFirst))
  return Array.from({ length: n }, (_, i) => Math.max(fromFirst[i + 1], fromSecond[i + 1])).join(" ")
}
