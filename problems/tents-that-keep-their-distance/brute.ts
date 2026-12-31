function solve(input: string) {
  const [size, ...meadow] = input.trim().split("\n")
  const w = Number(size.split(" ")[1])
  if (w > 9) throw new Error("The meadow is too wide for this way")
  let best = new Map([[0, 0]])
  for (const line of meadow) {
    const next = new Map<number, number>()
    for (let tents = 0; tents < 2 ** w; tents++) {
      if (tents & (tents << 1)) continue
      if ([...line].some((field, i) => field === "#" && (tents >> i) & 1)) continue
      const count = tents.toString(2).split("1").length - 1
      for (const [above, sum] of best) {
        if (above & tents) continue
        next.set(tents, Math.max(next.get(tents) ?? 0, sum + count))
      }
    }
    best = next
  }
  return String(Math.max(...best.values()))
}
