function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [n] = first.split(" ").map(Number)
  const history = new Map<string, { days: number[]; prices: number[] }>()

  for (const line of lines.slice(0, n)) {
    const [item, price, day] = line.split(" ")
    if (!history.has(item)) history.set(item, { days: [], prices: [] })
    const { days, prices } = history.get(item)!
    days.push(Number(day))
    prices.push(Number(price))
  }

  const answer = (question: string) => {
    const [item, day] = question.split(" ")
    const { days, prices } = history.get(item) ?? { days: [], prices: [] }
    let low = 0
    let high = days.length
    while (low < high) {
      const middle = (low + high) >> 1
      if (days[middle] <= Number(day)) low = middle + 1
      else high = middle
    }
    return prices[low - 1] ?? "unknown"
  }

  return lines.slice(n).map(answer).join("\n")
}
