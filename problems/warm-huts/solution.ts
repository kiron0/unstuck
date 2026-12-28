function solve(input: string) {
  const [n, m, ...data] = input.trim().split(/\s+/).map(Number)
  const pipes = data.slice(0, n).map((price, i) => [price, i + 1, 0])
  for (let i = n; i < n + 3 * m; i += 3) pipes.push([data[i + 2], data[i], data[i + 1]])
  pipes.sort((one, other) => one[0] - other[0])

  const leader = Int32Array.from({ length: n + 1 }, (_, hut) => hut)
  const find = (hut: number) => {
    while (leader[hut] !== hut) {
      leader[hut] = leader[leader[hut]]
      hut = leader[hut]
    }
    return hut
  }

  let total = 0
  for (const [price, a, b] of pipes) {
    const from = find(a)
    const to = find(b)
    if (from === to) continue
    leader[from] = to
    total += price
  }

  return total
}
