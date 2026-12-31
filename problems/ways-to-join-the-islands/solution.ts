const mod = 1000000007

function multiply(a: number, b: number) {
  return (((a * (b >>> 16)) % mod) * 65536 + a * (b & 65535)) % mod
}

function power(base: number, exponent: number) {
  let result = 1
  for (let rest = exponent; rest > 0; rest = Math.floor(rest / 2)) {
    if (rest % 2) result = multiply(result, base)
    base = multiply(base, base)
  }
  return result
}

function determinant(table: number[][], size: number) {
  let result = 1
  for (let column = 0; column < size; column++) {
    let row = column
    while (row < size && table[row][column] === 0) row++
    if (row === size) return 0
    if (row !== column) {
      const lower = table[row]
      table[row] = table[column]
      table[column] = lower
      result = mod - result
    }

    const top = table[column]
    result = multiply(result, top[column])
    const inverse = power(top[column], mod - 2)
    for (let below = column + 1; below < size; below++) {
      const line = table[below]
      const factor = multiply(line[column], inverse)
      if (factor === 0) continue
      for (let i = column; i < size; i++) line[i] = (line[i] + mod - multiply(factor, top[i])) % mod
    }
  }
  return result
}

function solve(input: string) {
  const [[n], ...bridges] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const table = Array.from({ length: n + 1 }, () => new Array<number>(n + 1).fill(0))
  for (const [a, b] of bridges) {
    for (const [from, to] of [[a, b], [b, a]]) {
      table[from][from]++
      table[from][to] = (table[from][to] + mod - 1) % mod
    }
  }
  const smaller = table.slice(1, n).map((line) => line.slice(1, n))

  return String(determinant(smaller, n - 1))
}
