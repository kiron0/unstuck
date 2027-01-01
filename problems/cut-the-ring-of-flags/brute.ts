function solve(input: string) {
  const ring = input.trim()
  if (ring.length > 1000) throw new Error("Too many cuts for this way")
  let best = ring.length
  for (let cut = 0; cut < ring.length; cut++) {
    const row = ring.slice(cut) + ring.slice(0, cut)
    for (const goal of ["rb", "br"]) {
      const pattern = goal.repeat(ring.length)
      best = Math.min(best, [...row].filter((flag, i) => flag !== pattern[i]).length)
    }
  }
  return best
}
