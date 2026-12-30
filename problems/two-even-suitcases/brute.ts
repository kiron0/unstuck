function solve(input: string) {
  const [n, ...things] = input.trim().split(/\s+/).map(Number)
  const total = things.reduce((sum, thing) => sum + thing, 0)
  if (n * total > 60000000) throw new Error("Too many things for this way")
  const possible = new Uint8Array(total + 1)
  possible[0] = 1
  for (const thing of things) {
    for (let weight = total; weight >= thing; weight--) possible[weight] |= possible[weight - thing]
  }
  let best = total
  let count = 0
  possible.forEach((yes, weight) => {
    if (!yes) return
    count++
    best = Math.min(best, Math.abs(total - 2 * weight))
  })
  return `${best} ${count}`
}
