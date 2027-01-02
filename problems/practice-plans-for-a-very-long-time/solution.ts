function solve(input: string) {
  const mod = 1000000007n
  const empty = () => Array.from({ length: 6 }, () => new Array<bigint>(6).fill(0n))

  function join(a: bigint[][], b: bigint[][]) {
    return a.map((row) => b.map((_, column) => row.reduce((sum, count, i) => sum + count * b[i][column], 0n) % mod))
  }

  let step = empty()
  for (let free = 0; free < 2; free++) {
    for (let short = 0; short < 3; short++) {
      const from = 3 * free + short
      step[from][3 * free]++
      if (short < 2) step[from][from + 1]++
      if (free === 0) step[from][3]++
    }
  }

  let result = empty()
  result.forEach((row, i) => (row[i] = 1n))
  for (let days = BigInt(input.trim()); days > 0n; days /= 2n) {
    if (days % 2n === 1n) result = join(result, step)
    step = join(step, step)
  }
  return result[0].reduce((sum, count) => sum + count, 0n) % mod
}
