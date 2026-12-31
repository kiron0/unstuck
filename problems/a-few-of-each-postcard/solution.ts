function solve(input: string) {
  const [[, k], cards] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let kept = 0

  cards.forEach((card, i) => {
    if (kept >= k && cards[kept - k] === card) return
    cards[kept] = card
    kept++
  })

  return `${kept}\n${cards.slice(0, kept).join(" ")}`
}
