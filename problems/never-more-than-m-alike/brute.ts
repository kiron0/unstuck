function solve(input: string) {
  const [[, m], lanterns] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (lanterns.reduce((product, count) => product * (count + 1), 1) > 50000) throw new Error("Too many rows for this way")
  const known = new Map<string, number>()

  function longest(left: number[], last: number, equal: number): number {
    const name = `${left.join(" ")}|${last}|${equal}`
    const before = known.get(name)
    if (before !== undefined) return before
    let best = 0
    left.forEach((count, colour) => {
      const run = colour === last ? equal + 1 : 1
      if (count === 0 || run > m) return
      best = Math.max(best, 1 + longest(left.map((other, i) => other - Number(i === colour)), colour, run))
    })
    known.set(name, best)
    return best
  }

  return longest(lanterns, -1, 0)
}
