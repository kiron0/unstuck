function solve(input: string) {
  const [, ...logs] = input.trim().split("\n")

  const check = (log: string) => {
    let low = 0
    let high = 0
    for (const mark of log) {
      if (mark === "+") {
        low++
        high++
        continue
      }
      low = Math.max(0, low - 1)
      high += mark === "?" ? 1 : -1
      if (high < 0) return "no"
    }
    return low === 0 ? "yes" : "no"
  }

  return logs.map(check).join("\n")
}
