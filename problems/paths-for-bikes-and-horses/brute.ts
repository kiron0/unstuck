function solve(input: string) {
  const [[n, m], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m > 11) throw new Error("Too many paths for this way")
  const works = (kept: number[][], not: number) => {
    const reached = new Set([1])
    for (const hut of reached) {
      for (const [kind, a, b] of kept) {
        if (kind === not) continue
        if (a === hut) reached.add(b)
        if (b === hut) reached.add(a)
      }
    }
    return reached.size === n
  }
  let best = -1
  for (let set = 0; set < 2 ** m; set++) {
    const kept = paths.filter((_, i) => (set >> i) & 1)
    if (works(kept, 1) && works(kept, 2)) best = Math.max(best, m - kept.length)
  }
  return String(best)
}
