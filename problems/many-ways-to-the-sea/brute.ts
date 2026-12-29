function solve(input: string) {
  const [first, ...rest] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const [n, m, k] = first
  if (n > 40 || m > 150) throw new Error("Too many towns for this way")
  let best: number[][] = Array.from({ length: n + 1 }, () => [])
  for (;;) {
    const next: number[][] = Array.from({ length: n + 1 }, (_, town) => (town === 1 ? [0] : []))
    for (const [a, b, c] of rest) next[b].push(...best[a].map((price) => price + c))
    const short = next.map((list) => list.sort((one, other) => one - other).slice(0, k))
    if (JSON.stringify(short) === JSON.stringify(best)) break
    best = short
  }
  return best[n].length ? best[n].join(" ") : -1
}
