function solve(input: string) {
  const [[n, k], ...rowers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 12) throw new Error("Too many crews for this way")
  let best = 0
  for (let set = 1; set < 2 ** n; set++) {
    const crew = rowers.filter((_, i) => (set >> i) & 1)
    if (crew.length !== k) continue
    const strength = crew.reduce((sum, [power]) => sum + power, 0)
    best = Math.max(best, strength * Math.min(...crew.map(([, pace]) => pace)))
  }
  return best
}
