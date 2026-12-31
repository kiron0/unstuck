function solve(input: string) {
  const [[n, q], cards, ...steps] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 5000000) throw new Error("Too many cards for this way")
  const answers: number[] = []
  for (const [type, from, to] of steps) {
    if (type === 2) answers.push(cards.slice(from - 1, to).reduce((sum, card) => sum + card, 0))
    else for (let i = from - 1; i < to; i++) {
      let root = Math.round(Math.sqrt(cards[i]))
      while (root * root > cards[i]) root--
      cards[i] = root
    }
  }
  return answers.join("\n")
}
