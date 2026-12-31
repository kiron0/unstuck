function solve(input: string) {
  const [[n, m], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 8 || m > 14) throw new Error("Too many roads for this way")
  let fastest = Infinity
  let ways = 0
  let uses = Array<number>(m).fill(0)
  const seen = new Set([1])
  const taken: number[] = []
  const walk = (place: number, time: number) => {
    if (place === n) {
      if (time < fastest) {
        fastest = time
        ways = 0
        uses = uses.map(() => 0)
      }
      if (time > fastest) return
      ways++
      for (const road of taken) uses[road]++
      return
    }
    roads.forEach(([a, b, minutes], road) => {
      if (place !== a && place !== b) return
      const next = a + b - place
      if (seen.has(next)) return
      seen.add(next)
      taken.push(road)
      walk(next, time + minutes)
      taken.pop()
      seen.delete(next)
    })
  }
  walk(1, 0)
  return uses.map((count) => (count === 0 ? "never" : count === ways ? "always" : "sometimes")).join("\n")
}
