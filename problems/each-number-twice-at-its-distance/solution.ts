function solve(input: string) {
  const [[n], numbers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const sorted = [...numbers].sort((a, b) => b - a)
  const row = new Array<number>(2 * n).fill(0)
  const used = new Set<number>()

  function fill(): boolean {
    const at = row.indexOf(0)
    if (at < 0) return true

    for (const number of sorted) {
      if (used.has(number) || row[at + number] !== 0) continue
      used.add(number)
      row[at] = row[at + number] = number
      if (fill()) return true
      used.delete(number)
      row[at] = row[at + number] = 0
    }
    return false
  }

  return fill() ? row.join(" ") : "-1"
}
