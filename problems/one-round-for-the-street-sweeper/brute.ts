function solve(input: string) {
  const [[, m], ...streets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m > 14) throw new Error("Too many streets for this way")
  const start = streets[0][0]
  const states = new Set([`${start} 0`])
  for (const state of states) {
    const [place, used] = state.split(" ").map(Number)
    streets.forEach(([a, b, type], i) => {
      if (used & (1 << i)) return
      if (a === place) states.add(`${b} ${used | (1 << i)}`)
      if (b === place && type === 2) states.add(`${a} ${used | (1 << i)}`)
    })
  }
  return states.has(`${start} ${2 ** m - 1}`) ? "yes" : "no"
}
