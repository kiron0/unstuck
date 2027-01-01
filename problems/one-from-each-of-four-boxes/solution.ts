function solve(input: string) {
  const [[, s], first, second, third, fourth] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const counts = new Map<number, number>()
  for (const a of first) {
    for (const b of second) {
      counts.set(a + b, (counts.get(a + b) ?? 0) + 1)
    }
  }

  let ways = 0
  for (const c of third) {
    for (const d of fourth) ways += counts.get(s - c - d) ?? 0
  }
  return ways
}
