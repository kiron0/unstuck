function solve(input: string) {
  const [[k, m], rows, stencils] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m > 100000) throw new Error("Too many rows for this way")
  while (rows.length < m) {
    let row = 0
    for (let i = 0; i < k; i++) row ^= stencils[i] & rows[rows.length - 1 - i]
    rows.push(row)
  }
  return rows[m - 1]
}
