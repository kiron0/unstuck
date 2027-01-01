function solve(input: string) {
  const [[n], now, wanted] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const start = wanted.slice(0, 5).map((height, i) => height - now[i])
  if (n > 4 || start.some((change) => Math.abs(change) > 3)) throw new Error("Too many shapes for this way")
  const goal = start.map(() => 0).join(" ")
  let wave = [start]
  const seen = new Set([start.join(" ")])
  for (let steps = 0; ; steps++) {
    if (wave.some((changes) => changes.join(" ") === goal)) return steps
    const next: number[][] = []
    for (const changes of wave) {
      for (let first = 0; first < n; first++) {
        for (let last = first; last < n; last++) {
          for (const amount of [1, -1]) {
            const changed = changes.map((change, i) => (i >= first && i <= last ? change + amount : change))
            const name = changed.join(" ")
            if (seen.has(name) || changed.some((change) => Math.abs(change) > 5)) continue
            seen.add(name)
            next.push(changed)
          }
        }
      }
    }
    wave = next
  }
}
