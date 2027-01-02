function solve(input: string) {
  const [[n, q], games] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 4000000) throw new Error("Too many moves for this way")
  const pile = Array.from({ length: n }, (_, i) => i + 1)
  return games
    .map((game) => {
      const above = pile.indexOf(game)
      pile.splice(above, 1)
      pile.unshift(game)
      return above
    })
    .join(" ")
}
