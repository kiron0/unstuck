function solve(input: string) {
  const letters = [...input.trim()]
  const smallest = [...letters, "~"]
  for (let i = letters.length - 1; i >= 0; i--) {
    if (smallest[i + 1] < smallest[i]) smallest[i] = smallest[i + 1]
  }

  const pile: string[] = []
  const word: string[] = []
  for (let i = 0; i < letters.length; i++) {
    pile.push(letters[i])
    while (pile.length > 0 && pile[pile.length - 1] <= smallest[i + 1]) word.push(pile.pop()!)
  }

  return word.join("")
}
