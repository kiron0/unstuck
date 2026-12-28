function solve(input: string) {
  const [[n, limit], ...things] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let best = 0
  for (let choice = 0; choice < 2 ** n; choice++) {
    const packed = things.filter((_, i) => (choice >> i) & 1)
    const weight = packed.reduce((sum, thing) => sum + thing[0], 0)
    if (weight <= limit) best = Math.max(best, packed.reduce((sum, thing) => sum + thing[1], 0))
  }
  return best
}
