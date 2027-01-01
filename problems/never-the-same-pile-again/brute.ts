function solve(input: string) {
  const [, ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const games = lines.filter((_, i) => i % 2 === 1)
  const sizes = games.map((piles) => piles.reduce((product, pile) => Math.min(product * (pile + 1), 1000000), 1))
  if (sizes.some((size) => size > 3000) || games.length > 50) throw new Error("Too many situations for this way")

  return games
    .map((start) => {
      const known = new Map<string, boolean>()

      function wins(piles: number[], closed: number): boolean {
        const name = `${piles.join(" ")}|${closed}`
        const before = known.get(name)
        if (before !== undefined) return before
        const result = piles.some((pile, i) => {
          if (pile === 0 || i === closed) return false
          return !wins(piles.map((size, j) => (j === i ? size - 1 : size)), i)
        })
        known.set(name, result)
        return result
      }

      return wins(start, -1) ? "first" : "second"
    })
    .join("\n")
}
