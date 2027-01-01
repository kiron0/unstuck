function solve(input: string) {
  const [[n, q], vans, ...walks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 4000000) throw new Error("Too many vans for this way")
  return walks
    .slice(0, q)
    .map(([a, b]) => {
      const counts = new Map<number, number>()
      for (const flavour of vans.slice(a - 1, b)) counts.set(flavour, (counts.get(flavour) ?? 0) + 1)
      for (const [flavour, count] of counts) if (count * 2 > b - a + 1) return flavour
      return 0
    })
    .join("\n")
}
