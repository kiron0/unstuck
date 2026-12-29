function solve(input: string) {
  const [[n], ...canals] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let best = Infinity
  for (let wet = 1; wet < 2 ** (n - 1); wet += 2) {
    const isWet = (place: number) => ((wet >> (place - 1)) & 1) === 1
    best = Math.min(best, canals.reduce((sum, [from, to, price]) => (isWet(from) && !isWet(to) ? sum + price : sum), 0))
  }
  return best
}
