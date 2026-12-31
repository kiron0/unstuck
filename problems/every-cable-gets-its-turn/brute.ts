function solve(input: string) {
  const [[n, m], ...cables] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 60000) throw new Error("Too many cables for this way")
  const sorted = [...cables].sort((one, other) => one[2] - other[2])
  return cables.map((first) => {
    let group = Array.from({ length: n + 1 }, (_, i) => i)
    let total = 0
    for (const [a, b, price] of [first, ...sorted]) {
      const [one, other] = [group[a], group[b]]
      if (one === other) continue
      group = group.map((value) => (value === other ? one : value))
      total += price
    }
    return total
  }).join("\n")
}
