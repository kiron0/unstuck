function solve(input: string) {
  const [n, ...bells] = input.trim().split(/\s+/).map(Number)
  if (n > 14) throw new Error("Too many bells for this way")
  const known = new Map<number, number>()
  const loudest = (hanging: number): number => {
    const saved = known.get(hanging)
    if (saved !== undefined) return saved
    const places = bells.flatMap((_, i) => (hanging & (1 << i) ? [i] : []))
    let best = 0
    for (let i = 1; i < places.length - 1; i++) {
      const ring = bells[places[i - 1]] * bells[places[i]] * bells[places[i + 1]]
      best = Math.max(best, ring + loudest(hanging ^ (1 << places[i])))
    }
    known.set(hanging, best)
    return best
  }
  return loudest(2 ** n - 1)
}
