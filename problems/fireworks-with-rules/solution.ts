function solve(input: string) {
  const [first, ...rules] = input.trim().split("\n")
  const n = parseInt(first)
  const arrows = rules.map((rule) => {
    const [kind, ...numbers] = rule.split(" ")
    const [a, b, d] = numbers.map(Number)
    return kind === "min" ? [a, b, d] : [b, a, -d]
  })
  const times = new Array(n + 1).fill(0)

  for (let round = 0; round < n; round++) {
    let changed = false
    for (const [from, to, gap] of arrows) {
      if (times[from] + gap <= times[to]) continue
      times[to] = times[from] + gap
      changed = true
    }
    if (!changed) return times.slice(1).join(" ")
  }

  return "impossible"
}
