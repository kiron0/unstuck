function solve(input: string) {
  const sign = input.trim()
  const last = new Map<string, number>()
  for (let i = 0; i < sign.length; i++) last.set(sign[i], i)

  const pile: string[] = []
  for (let i = 0; i < sign.length; i++) {
    const letter = sign[i]
    if (pile.includes(letter)) continue
    while (pile.length > 0 && pile.at(-1)! > letter && last.get(pile.at(-1)!)! > i) pile.pop()
    pile.push(letter)
  }

  return pile.join("")
}
