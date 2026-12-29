function solve(input: string) {
  const [, ...things] = input.trim().split(/\s+/).map(Number)

  let total = 0
  let sums = 1n
  for (const thing of things) {
    total += thing
    sums |= sums << BigInt(thing)
  }

  const row = sums.toString(2)
  let left = Math.floor(total / 2)
  while (row[left] === "0") left--

  return `${total - 2 * left} ${row.replaceAll("0", "").length}`
}
