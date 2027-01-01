function solve(input: string) {
  const [[t], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return Array.from({ length: t }, (_, game) => {
    const piles = lines[game * 2 + 1]
    const total = piles.reduce((sum, pile) => sum + pile, 0)
    const largest = piles.reduce((most, pile) => Math.max(most, pile), 0)
    const firstWins = total % 2 === 1 || largest > total - largest
    return firstWins ? "first" : "second"
  }).join("\n")
}
