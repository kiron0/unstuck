function solve(input: string) {
  const [[n], ...below] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many pictures for this way")
  const rows: bigint[][] = []
  const waiting: [number, number, bigint][] = [[1, 0, 0n]]
  while (waiting.length) {
    const [picture, row, spot] = waiting.pop()!
    rows[row] ??= []
    rows[row].push(spot)
    const [left, right] = below[picture - 1]
    if (left) waiting.push([left, row + 1, 2n * spot])
    if (right) waiting.push([right, row + 1, 2n * spot + 1n])
  }
  let widest = 0n
  for (const row of rows) {
    const low = row.reduce((one, other) => (one < other ? one : other))
    const high = row.reduce((one, other) => (one > other ? one : other))
    if (high - low + 1n > widest) widest = high - low + 1n
  }
  return String(widest)
}
