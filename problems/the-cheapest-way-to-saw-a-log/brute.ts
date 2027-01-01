function solve(input: string) {
  const [[length, n], inside] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 120) throw new Error("Too many marks for this way")
  const marks = [0, ...inside, length]
  const known = new Map<string, number>()
  const cost = (from: number, to: number): number => {
    if (to - from < 2) return 0
    const key = `${from} ${to}`
    if (known.has(key)) return known.get(key)!
    let lowest = Infinity
    for (let cut = from + 1; cut < to; cut++) lowest = Math.min(lowest, cost(from, cut) + cost(cut, to))
    known.set(key, lowest + marks[to] - marks[from])
    return known.get(key)!
  }
  return String(cost(0, n + 1))
}
