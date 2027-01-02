function solve(input: string) {
  const p = Number(input.trim())
  if (p > 18) throw new Error("Too many cards for this way")
  if (p > 3) {
    let result = 1n
    for (let card = 1; card < 2 ** p; card++) {
      const other = 2 ** p - 1 - card
      if (card < other) continue
      result = (result * BigInt(other === 0 ? card : card + other - 1)) % 1000000007n
    }
    return result
  }
  const cards = 2 ** p - 1
  const spread: number[] = []
  for (let choice = 0; choice < 1 << cards; choice++) {
    if ([...choice.toString(2)].filter((digit) => digit === "1").length === 2 ** (p - 1)) spread.push(choice)
  }
  let best = Infinity
  function go(place: number, values: number[]) {
    if (place === p) {
      const product = values.reduce((total, value) => total * value, 1)
      if (product > 0) best = Math.min(best, product)
      return
    }
    for (const choice of spread) go(place + 1, values.map((value, i) => value + ((choice >> i) & 1) * 2 ** place))
  }
  go(0, Array.from({ length: cards }, () => 0))
  return best
}
