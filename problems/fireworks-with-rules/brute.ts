function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const n = parseInt(first)
  const rules = lines.map((line) => line.split(" ")).map(([kind, a, b, d]) => ({ kind, a: Number(a) - 1, b: Number(b) - 1, d: Number(d) }))
  const last = (n - 1) * Math.max(...rules.map(({ d }) => d))
  if (n > 4 || last > 12) throw new Error("Too many plans for this way")
  const good = (plan: number[]) =>
    rules.every(({ kind, a, b, d }) => a >= plan.length || b >= plan.length || (kind === "min" ? plan[b] - plan[a] >= d : plan[b] - plan[a] <= d))
  const search = (plan: number[]): number[] | undefined => {
    if (plan.length === n) return plan
    for (let time = 0; time <= last; time++) {
      const next = [...plan, time]
      const found = good(next) ? search(next) : undefined
      if (found) return found
    }
  }
  return search([])?.join(" ") ?? "impossible"
}
