function solve(input: string) {
  const [, ...cards] = input.trim().split("\n")

  const above = cards.map((_, card) => card)
  const find = (card: number) => {
    while (above[card] !== card) {
      above[card] = above[above[card]]
      card = above[card]
    }
    return card
  }

  const first = new Map<string, number>()
  cards.forEach((line, card) => {
    for (const contact of line.split(" ")) {
      const owner = first.get(contact)
      if (owner === undefined) first.set(contact, card)
      else above[find(card)] = find(owner)
    }
  })

  const amount = Array<number>(cards.length).fill(0)
  let most = 0
  for (const card of first.values()) {
    const leader = find(card)
    amount[leader]++
    most = Math.max(most, amount[leader])
  }

  return `${amount.filter((contacts) => contacts > 0).length} ${most}`
}
