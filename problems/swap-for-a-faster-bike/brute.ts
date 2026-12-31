function solve(input: string) {
  const [[n, m], bikes, ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 40 || m > 200) throw new Error("Too many towns for this way")
  const best = bikes.map(() => bikes.map(() => Infinity))
  best[0][0] = 0
  for (let changed = true; changed; ) {
    changed = false
    const improve = (town: number, bike: number, time: number) => {
      if (time >= best[town][bike]) return
      best[town][bike] = time
      changed = true
    }
    for (let bike = 0; bike < n; bike++) {
      for (let town = 0; town < n; town++) improve(town, town, best[town][bike])
      for (const [u, v, length] of roads) {
        improve(v - 1, bike, best[u - 1][bike] + length * bikes[bike])
        improve(u - 1, bike, best[v - 1][bike] + length * bikes[bike])
      }
    }
  }
  return Math.min(...best[n - 1])
}
