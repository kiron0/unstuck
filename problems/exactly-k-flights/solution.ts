function solve(input: string) {
  const [[n, , k], ...flights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let table = Array.from({ length: n }, () => Array<number>(n).fill(Infinity))
  for (const [a, b, c] of flights) {
    table[a - 1][b - 1] = Math.min(table[a - 1][b - 1], c)
  }

  const join = (row: number[]) => {
    const result = Array<number>(n).fill(Infinity)
    for (let middle = 0; middle < n; middle++) {
      if (row[middle] === Infinity) continue
      for (let city = 0; city < n; city++) {
        result[city] = Math.min(result[city], row[middle] + table[middle][city])
      }
    }
    return result
  }

  let best = Array<number>(n).fill(Infinity)
  best[0] = 0
  for (let left = k; left > 0; left >>= 1) {
    if (left & 1) best = join(best)
    table = table.map(join)
  }

  return best[n - 1] === Infinity ? -1 : best[n - 1]
}
