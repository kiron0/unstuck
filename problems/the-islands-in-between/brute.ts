function solve(input: string) {
  const [[n, m], ...ferries] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 400000) throw new Error("Too many islands for this way")
  const needed: number[] = []
  for (let closed = 1; closed <= n; closed++) {
    const group = Array.from({ length: n + 1 }, (_, i) => i)
    const find = (island: number): number => (group[island] === island ? island : (group[island] = find(group[island])))
    let parts = n - 1
    for (const [one, other] of ferries) {
      if (one === closed || other === closed || find(one) === find(other)) continue
      group[find(one)] = find(other)
      parts--
    }
    if (parts > 1) needed.push(closed)
  }
  return needed.length ? `${needed.length}\n${needed.join(" ")}` : 0
}
