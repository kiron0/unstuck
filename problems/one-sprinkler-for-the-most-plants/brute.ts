function solve(input: string) {
  const [[n, r], ...plants] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 11) throw new Error("Too many plants for this way")

  const square = (a: number, b: number) => (plants[a][0] - plants[b][0]) ** 2 + (plants[a][1] - plants[b][1]) ** 2
  const fits = (a: number, b: number, c: number) => {
    const [low, middle, high] = [square(a, b), square(b, c), square(a, c)].sort((x, y) => x - y)
    if (low + middle <= high) return high <= 4 * r * r
    const [ax, ay] = plants[a]
    const turn = (plants[b][0] - ax) * (plants[c][1] - ay) - (plants[b][1] - ay) * (plants[c][0] - ax)
    return BigInt(low) * BigInt(middle) * BigInt(high) <= 4n * BigInt(turn) ** 2n * BigInt(r) ** 2n
  }

  let most = 1
  for (let group = 1; group < 2 ** n; group++) {
    const members = plants.map((_, i) => i).filter((i) => (group >> i) & 1)
    const fine = members.every((a) => members.every((b) => members.every((c) => fits(a, b, c))))
    if (fine) most = Math.max(most, members.length)
  }
  return String(most)
}
