const prime = 1000000007

function times(a: number, b: number) {
  return (((a * (b >>> 16)) % prime) * 65536 + a * (b & 65535)) % prime
}

function multiply(left: number[][], right: number[][]) {
  return left.map((row) => {
    const result = new Array<number>(right.length).fill(0)
    row.forEach((first, middle) => {
      if (first === 0) return
      for (let i = 0; i < result.length; i++) result[i] = (result[i] + times(first, right[middle][i])) % prime
    })
    return result
  })
}

function solve(input: string) {
  const [[n, , k], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let table = Array.from({ length: n + 1 }, () => new Array<number>(n + 1).fill(0))
  for (const [a, b] of lines) table[a - 1][b - 1]++
  table[n - 1][n] = 1
  table[n][n] = 1

  let row = [table.map((_, i) => Number(i === 0))]
  let steps = k + 1
  while (steps > 0) {
    if (steps % 2 === 1) row = multiply(row, table)
    steps = Math.floor(steps / 2)
    if (steps > 0) table = multiply(table, table)
  }

  return String(row[0][n])
}
