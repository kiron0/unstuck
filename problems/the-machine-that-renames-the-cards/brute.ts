function solve(input: string) {
  const [[n, q], first, changes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 1000000) throw new Error("Too many cards for this way")
  let cards = first
  const answers = changes.map((change) => {
    cards = cards.map((card) => card ^ change)
    const known = new Set(cards)
    let missing = 0
    while (known.has(missing)) missing++
    return missing
  })
  return answers.join(" ")
}
