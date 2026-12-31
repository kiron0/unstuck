function solve(input: string) {
  const [[n], days, ...passes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 400) throw new Error("Too many days for this way")
  const known = new Map<number, number>()
  const pay = (from: number): number => {
    if (from === n) return 0
    const stored = known.get(from)
    if (stored !== undefined) return stored
    let best = Infinity
    for (const [length, price] of passes) {
      const last = days[from] + length - 1
      best = Math.min(best, price + pay(days.filter((day) => day <= last).length))
    }
    known.set(from, best)
    return best
  }
  return String(pay(0))
}
