function solve(input: string) {
  const [[n], ...bridges] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const near: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [one, other] of bridges) {
    near[one].push(other)
    near[other].push(one)
  }
  if (n <= 11) {
    const reach = near.slice(1).map((list, i) => list.reduce((set, other) => set | (1 << (other - 1)), 1 << i))
    let best = n
    for (let set = 1; set < 1 << n; set++) {
      let heard = 0
      let bells = 0
      for (let i = 0; i < n; i++) {
        if (!((set >> i) & 1)) continue
        heard |= reach[i]
        bells++
      }
      if (heard === (1 << n) - 1) best = Math.min(best, bells)
    }
    return best
  }
  if (n > 1500) throw new Error("Too many houses for this way")
  const count = (house: number, before: number): number[] => {
    let own = 1
    let none = 0
    let behind = 0
    let extra = Infinity
    for (const next of near[house]) {
      if (next === before) continue
      const [a, b, c] = count(next, house)
      own += Math.min(a, b, c)
      none += b
      behind += Math.min(a, b)
      extra = Math.min(extra, a - Math.min(a, b))
    }
    return [own, behind + extra, none]
  }
  const [own, behind] = count(1, 0)
  return Math.min(own, behind)
}
