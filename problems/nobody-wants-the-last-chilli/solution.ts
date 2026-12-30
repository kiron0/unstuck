function solve(input: string) {
  const [, ...lines] = input.trim().split("\n")
  const games = lines.filter((_, i) => i % 2).map((line) => line.split(" ").map(Number))

  const count = (bowls: number[]) => {
    if (bowls.every((bowl) => bowl === 1)) return bowls.length % 2 ? 0 : bowls.length
    const all = bowls.reduce((one, other) => one ^ other)
    return bowls.filter((bowl) => (bowl ^ all) < bowl).length
  }

  return games.map(count).join("\n")
}
