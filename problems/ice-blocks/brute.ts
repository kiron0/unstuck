function solve(input: string) {
  const blocks = input.trim().split("\n")[1].split(" ").map(Number)
  if (blocks.length > 20) throw new Error("Too many blocks for this way")
  const full = 2 ** blocks.length - 1
  const length = (set: number) => blocks.reduce((sum, block, i) => ((set >> i) & 1 ? sum + block : sum), 0)
  const known = new Map<number, number>()
  const cut = (set: number): number => {
    if ((set & (set - 1)) === 0) return 0
    const old = known.get(set)
    if (old !== undefined) return old
    let best = Infinity
    for (let part = (set - 1) & set; part > 0; part = (part - 1) & set) best = Math.min(best, cut(part) + cut(set ^ part))
    known.set(set, best + length(set))
    return best + length(set)
  }
  return cut(full)
}
