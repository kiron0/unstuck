function solve(input: string) {
  const [[, m, cost], ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let best = new Array<number>(m).fill(0)
  for (const row of rows) {
    const from = new Array<number>(m)
    let offer = -Infinity
    for (let j = 0; j < m; j++) {
      offer = Math.max(offer - cost, best[j])
      from[j] = offer
    }

    offer = -Infinity
    for (let j = m - 1; j >= 0; j--) {
      offer = Math.max(offer - cost, best[j])
      from[j] = Math.max(from[j], offer)
    }
    best = from.map((value, j) => value + row[j])
  }

  return String(best.reduce((a, b) => Math.max(a, b)))
}
