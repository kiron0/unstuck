function solve(input: string) {
  const [n, k, ...glazes] = input.trim().split(/\s+/).map(Number)
  if (n > 8 || k > 6) throw new Error("Too many plans for this way")
  const kinds = [...new Set(glazes)]
  let plans = new Set([kinds.map((kind) => `${glazes.filter((glaze) => glaze === kind).length}:0`).sort().join(" ")])
  for (let hour = 0; ; hour++) {
    const next = new Set<string>()
    for (const plan of plans) {
      const state = plan.split(" ").map((part) => part.split(":").map(Number))
      if (state.every(([left]) => left === 0)) return hour
      for (let pick = -1; pick < state.length; pick++) {
        if (pick >= 0 && (state[pick][0] === 0 || state[pick][1] > 0)) continue
        const after = state.map(([left, wait], i) => (i === pick ? `${left - 1}:${k}` : `${left}:${Math.max(0, wait - 1)}`))
        next.add(after.sort().join(" "))
      }
    }
    plans = next
  }
}
