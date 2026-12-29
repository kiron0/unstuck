function solve(input: string) {
  const [n, k] = input.trim().split(" ").map(Number)
  if (n > 2000) throw new Error("Too many cards for this way")
  const show = (cards: number[]) => {
    const pile = [...cards]
    const table: number[] = []
    while (pile.length) {
      table.push(pile.shift()!)
      for (let i = 0; i < k && pile.length; i++) pile.push(pile.shift()!)
    }
    return table
  }
  if (n > 6) {
    const pile = Array<number>(n)
    show(Array.from({ length: n }, (_, i) => i)).forEach((place, i) => (pile[place] = i + 1))
    if (show(pile).some((card, i) => card !== i + 1)) throw new Error("The trick fails")
    return pile.join(" ")
  }
  const search = (front: number[]): string => {
    if (front.length === n) return show(front).every((card, i) => card === i + 1) ? front.join(" ") : ""
    for (let card = 1; card <= n; card++) {
      if (front.includes(card)) continue
      const result = search([...front, card])
      if (result) return result
    }
    return ""
  }
  return search([])
}
