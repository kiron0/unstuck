function solve(input: string) {
  const [n, s, ...museums] = input.trim().split(/\s+/).map(Number)
  let best = 0
  for (let plan = 0; plan < 1 << n; plan++) {
    let money = s
    let stamps = 0
    let fine = true
    for (let i = 0; i < n; i++) {
      if (!((plan >> i) & 1)) continue
      money += museums[i]
      stamps++
      if (money < 0) fine = false
    }
    if (fine) best = Math.max(best, stamps)
  }
  return best
}
