function solve(input: string) {
  const row = input.trim()
  const first = new Map([[0, 0]])
  let total = 0
  let longest = 0
  let from = 0

  for (let i = 1; i <= row.length; i++) {
    total += row[i - 1] === "R" ? 1 : -1
    const start = first.get(total) ?? i
    first.set(total, start)
    if (i - start > longest) {
      longest = i - start
      from = start + 1
    }
  }

  return `${longest} ${from}`
}
