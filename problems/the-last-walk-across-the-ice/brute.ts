function solve(input: string) {
  const [[r, c], ...days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (r * c > 900) throw new Error("Too many searches for this way")
  const melted = new Set<string>()
  function canCross() {
    const reached = new Set<string>()
    const waiting: number[][] = []
    const visit = (y: number, x: number) => {
      const key = `${y} ${x}`
      if (y < 1 || y > r || x < 1 || x > c || melted.has(key) || reached.has(key)) return
      reached.add(key)
      waiting.push([y, x])
    }
    for (let x = 1; x <= c; x++) visit(1, x)
    while (waiting.length > 0) {
      const [y, x] = waiting.pop()!
      if (y === r) return true
      visit(y + 1, x)
      visit(y - 1, x)
      visit(y, x + 1)
      visit(y, x - 1)
    }
    return false
  }
  for (let day = 0; day < days.length; day++) {
    melted.add(days[day].join(" "))
    if (!canCross()) return day
  }
  return days.length
}
