function remainder(value: bigint) {
  return ((value % 1000003n) + 1000003n) % 1000003n
}

function determinant(table: bigint[][]): bigint {
  if (table.length === 0) return 1n
  return table[0].reduce((sum, value, column) => {
    const rest = table.slice(1).map((row) => row.filter((_, i) => i !== column))
    return remainder(sum + (column % 2 ? -value : value) * determinant(rest))
  }, 0n)
}

function choices(count: number, size: number): number[][] {
  return Array.from({ length: 2 ** count }, (_, set) =>
    Array.from({ length: count }, (_, i) => i).filter((i) => (set >> i) & 1),
  ).filter((choice) => choice.length === size)
}

function solve(input: string) {
  const [[n, m], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 5 || m > 5) throw new Error("Too many tables for this way")
  const tests = lines.map((line) => line.map(BigInt))

  function rank(columns: number) {
    for (let size = Math.min(n, columns); size > 0; size--) {
      for (const rows of choices(n, size)) {
        for (const picked of choices(columns, size)) {
          if (determinant(rows.map((row) => picked.map((i) => tests[row][i]))) !== 0n) return size
        }
      }
    }
    return 0
  }

  const known = rank(m)
  if (rank(m + 1) > known) return "none"
  if (known < m) return `many ${m - known}`

  const all = Array.from({ length: m }, (_, i) => i)
  for (const rows of choices(n, m)) {
    const bottom = determinant(rows.map((row) => all.map((i) => tests[row][i])))
    if (bottom === 0n) continue
    return all
      .map((dial) => {
        const top = determinant(rows.map((row) => all.map((i) => tests[row][i === dial ? m : i])))
        let partner = 1n
        for (let i = 0; i < 1000001; i++) partner = (partner * bottom) % 1000003n
        return remainder(top * partner)
      })
      .join(" ")
  }
}
