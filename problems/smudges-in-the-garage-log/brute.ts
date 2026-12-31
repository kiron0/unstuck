function solve(input: string) {
  const [, ...logs] = input.trim().split("\n")
  return logs.map((log) => {
    if (log.length > 2000) throw new Error("Too many marks for this way")
    let possible = new Set([0])
    for (const mark of log) {
      const next = new Set<number>()
      for (const cars of possible) {
        if (mark !== "-") next.add(cars + 1)
        if (mark !== "+" && cars > 0) next.add(cars - 1)
        if (mark === "?") next.add(cars)
      }
      possible = next
    }
    return possible.has(0) ? "yes" : "no"
  }).join("\n")
}
