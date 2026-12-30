function solve(input: string) {
  const [, ...lines] = input.trim().split("\n")
  const games = lines.filter((_, i) => i % 2).map((line) => line.split(" ").map(Number))
  if (games.some((bowls) => bowls.reduce((product, bowl) => product * (bowl + 1), 1) > 5000)) throw new Error("Too many positions for this way")
  const known = new Map<string, number>()
  const wins = (bowls: number[]): number => {
    const left = bowls.filter((bowl) => bowl).sort((one, other) => one - other)
    if (!left.length) return 1
    const key = left.join(" ")
    if (known.has(key)) return known.get(key)!
    let good = 0
    left.forEach((bowl, i) => {
      for (let rest = 0; rest < bowl; rest++) good += wins(left.with(i, rest)) ? 0 : 1
    })
    known.set(key, good)
    return good
  }
  return games.map(wins).join("\n")
}
