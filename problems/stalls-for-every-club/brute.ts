function solve(input: string) {
  const [[n, m, k], days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many days for this way")
  for (const today of [...new Set(days)].sort((a, b) => a - b)) {
    const rows = days.map((day) => (day <= today ? "o" : " ")).join("").split(" ")
    if (rows.reduce((clubs, row) => clubs + Math.floor(row.length / k), 0) >= m) return today
  }
  return -1
}
