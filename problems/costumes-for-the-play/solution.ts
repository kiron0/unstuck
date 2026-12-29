function solve(input: string) {
  const [[n, m], ...minutes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const share = Array<number>(n + 1).fill(0)
  const price = Array<number>(m + 1).fill(0)
  const wornBy = Array<number>(m + 1).fill(0)
  const before = Array<number>(m + 1).fill(0)

  for (let actor = 1; actor <= n; actor++) {
    const gaps = Array<number>(m + 1).fill(Infinity)
    const reached = Array<boolean>(m + 1).fill(false)
    let at = 0
    wornBy[0] = actor
    while (wornBy[at]) {
      reached[at] = true
      const owner = wornBy[at]
      let next = 0
      for (let costume = 1; costume <= m; costume++) {
        if (reached[costume]) continue
        const gap = minutes[owner - 1][costume - 1] - share[owner] - price[costume]
        if (gap < gaps[costume]) {
          gaps[costume] = gap
          before[costume] = at
        }
        if (!next || gaps[costume] < gaps[next]) next = costume
      }

      const change = gaps[next]
      for (let costume = 0; costume <= m; costume++) {
        if (reached[costume]) {
          share[wornBy[costume]] += change
          price[costume] -= change
        } else {
          gaps[costume] -= change
        }
      }
      at = next
    }

    while (at) {
      wornBy[at] = wornBy[before[at]]
      at = before[at]
    }
  }

  let total = 0
  for (let costume = 1; costume <= m; costume++) {
    if (wornBy[costume]) total += minutes[wornBy[costume] - 1][costume - 1]
  }
  return total
}
