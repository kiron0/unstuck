function solve(input: string) {
  const [size, ...yard] = input.trim().split("\n")
  const columns = Number(size.split(" ")[1])
  const MOD = 1_000_000_007

  let ways = new Float64Array(1 << columns)
  ways[0] = 1
  for (const row of yard) {
    for (let column = 0; column < columns; column++) {
      const bit = 1 << column
      const next = new Float64Array(1 << columns)
      const add = (border: number, count: number) => {
        next[border] = (next[border] + count) % MOD
      }

      ways.forEach((count, border) => {
        if (!count) return
        const covered = border & bit
        if (row[column] === "#") {
          if (!covered) add(border, count)
        } else if (covered) {
          add(border ^ bit, count)
        } else {
          add(border | bit, count)
          if (column + 1 < columns && !(border & (bit << 1))) add(border | (bit << 1), count)
        }
      })
      ways = next
    }
  }

  return ways[0]
}
