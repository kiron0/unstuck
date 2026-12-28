function solve(input: string) {
  const [t, k, ...data] = input.trim().split(/\s+/).map(Number)
  const amounts = data.slice(0, k)
  const tins = data.slice(k, k + t)

  const grundy = [0]
  const largest = Math.max(...tins)
  for (let size = 1; size <= largest; size++) {
    let reached = 0
    for (const amount of amounts) if (amount <= size) reached |= 1 << grundy[size - amount]
    grundy.push(31 - Math.clz32(~reached & (reached + 1)))
  }

  const all = tins.reduce((mix, tin) => mix ^ grundy[tin], 0)
  let wins = 0
  for (const tin of tins) {
    const others = all ^ grundy[tin]
    for (const amount of amounts) if (amount <= tin && grundy[tin - amount] === others) wins++
  }

  return wins
}
