function solve(input: string) {
  const [[n], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const into = Array.from({ length: n - 1 }, (_, i) => roads.filter(([, b]) => b === i + 2))
  if (into.reduce((all, list) => all * Math.max(1, list.length), 1) > 100000) throw new Error("Too many plans for this way")
  let best = Infinity
  const plan: number[][] = []
  const choose = (town: number, total: number) => {
    if (total >= best) return
    if (town > n) {
      const reached = new Set([1])
      for (const place of reached) for (const [a, b] of plan) if (a === place) reached.add(b)
      if (reached.size === n) best = total
      return
    }
    for (const road of into[town - 2]) {
      plan.push(road)
      choose(town + 1, total + road[2])
      plan.pop()
    }
  }
  choose(2, 0)
  return best === Infinity ? -1 : best
}
