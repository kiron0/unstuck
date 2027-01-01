function solve(input: string) {
  const [[n], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 200) throw new Error("Too many huts for this way")
  const table = Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b) => (a === b ? 0 : Infinity)))
  for (const [a, b] of paths) table[a - 1][b - 1] = table[b - 1][a - 1] = 1
  for (let middle = 0; middle < n; middle++) {
    for (let a = 0; a < n; a++) {
      for (let b = 0; b < n; b++) table[a][b] = Math.min(table[a][b], table[a][middle] + table[middle][b])
    }
  }
  return table.map((row) => Math.max(...row)).join(" ")
}
