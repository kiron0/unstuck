function solve(input: string) {
  const [[n], ...doughs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 8) throw new Error("Too many orders for this way")
  let best = Infinity
  const plan = (left: number[][], clock: number, ready: number) => {
    if (left.length === 0) best = Math.min(best, ready)
    left.forEach(([knead, rise], i) => {
      plan(left.filter((_, k) => k !== i), clock + knead, Math.max(ready, clock + knead + rise))
    })
  }
  plan(doughs, 0, 0)
  return String(best)
}
