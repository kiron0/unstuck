function solve(input: string) {
  const flags = [...input.trim()]
  const n = flags.length
  const colour = (i: number) => (i % 2 === 0 ? "r" : "b")
  let paint = flags.filter((flag, i) => flag !== colour(i)).length
  let best = Math.min(paint, n - paint)
  flags.forEach((flag, i) => {
    if (n % 2 === 1) paint += flag === colour(i) ? 1 : -1
    best = Math.min(best, paint, n - paint)
  })
  return best
}
