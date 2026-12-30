function solve(input: string) {
  const [[n], flags] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 16) throw new Error("Too many flags for this way")
  let rows = new Set([""])
  for (const flag of flags) rows = new Set([...rows, ...[...rows].map((row) => `${row} ${flag}`)])
  return rows.size - 1
}
