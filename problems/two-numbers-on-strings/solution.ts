function solve(input: string) {
  const [[, first, second], ...beads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const table = [[0, 0], ...beads]
  const sum: number[] = []
  let one = first
  let other = second
  let carry = 0

  while (one || other || carry) {
    const value = table[one][0] + table[other][0] + carry
    sum.push(value % 10)
    carry = value > 9 ? 1 : 0
    one = table[one][1]
    other = table[other][1]
  }

  return sum.join(" ")
}
