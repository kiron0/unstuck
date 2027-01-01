function solve(input: string) {
  const [[n, , k], ...rules] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 6) throw new Error("Too many plans for this way")

  function possible(days: number, plan: number[]): boolean {
    if (plan.length === n) return rules.every(([a, b]) => plan[a - 1] < plan[b - 1])
    for (let day = 1; day <= days; day++) {
      if (plan.filter((other) => other === day).length === k) continue
      if (possible(days, [...plan, day])) return true
    }
    return false
  }

  let days = 1
  while (!possible(days, [])) days++
  return days
}
