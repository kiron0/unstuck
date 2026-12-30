function solve(input: string) {
  const [[, t], stones] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const first = new Map<number, number>()

  for (const [i, stone] of stones.entries()) {
    const partner = first.get(t - stone)
    if (partner) return `${partner} ${i + 1}`
    if (!first.has(stone)) first.set(stone, i + 1)
  }

  return "0 0"
}
