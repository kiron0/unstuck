function solve(input: string) {
  const [, piles] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const largest = Math.max(...piles)
  const moves = new Int32Array(largest + 1)
  for (let pile = 0; pile <= largest; pile++) {
    if (moves[pile] > 0) continue
    for (let root = 1; pile + root * root <= largest; root++) {
      moves[pile + root * root] = root * root
    }
  }
  return piles.map((pile) => moves[pile]).join(" ")
}
