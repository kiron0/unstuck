function solve(input: string) {
  const [[n, m], stoves, ...pipes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let best = Infinity
  for (let plan = 0; plan < 1 << m; plan++) {
    const group = Array.from({ length: n }, (_, hut) => hut)
    let price = 0
    pipes.forEach(([a, b, p], i) => {
      if (!((plan >> i) & 1)) return
      price += p
      const [old, now] = [group[a - 1], group[b - 1]]
      group.forEach((g, hut) => {
        if (g === old) group[hut] = now
      })
    })
    for (const g of new Set(group)) price += Math.min(...stoves.filter((_, hut) => group[hut] === g))
    best = Math.min(best, price)
  }
  return best
}
