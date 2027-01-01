function solve(input: string) {
  const [[n, m, cost], ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m * m > 2000000) throw new Error("The farm is too large for this way")
  let best = rows[0]
  for (const row of rows.slice(1)) {
    best = row.map((worth, j) => worth + Math.max(...best.map((value, i) => value - cost * Math.abs(i - j))))
  }
  return String(Math.max(...best))
}
