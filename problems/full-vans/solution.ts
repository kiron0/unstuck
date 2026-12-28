function solve(input: string) {
  const [n, k, c, ...heavy] = input.trim().split(/\s+/).map(Number)
  heavy.sort((one, other) => other - one)

  const weight = Array<number>(k).fill(0)
  const boxes = Array<number>(k).fill(0)
  let best = Infinity

  const place = (i: number) => {
    if (i === n) {
      best = Math.max(...weight)
      return
    }
    const tried = new Set<number>()
    for (let van = 0; van < k; van++) {
      const look = weight[van] * 100 + boxes[van]
      if (boxes[van] === c || weight[van] + heavy[i] >= best || tried.has(look)) continue
      tried.add(look)
      weight[van] += heavy[i]
      boxes[van]++
      place(i + 1)
      weight[van] -= heavy[i]
      boxes[van]--
    }
  }

  place(0)
  return best
}
