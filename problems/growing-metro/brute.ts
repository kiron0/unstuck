function solve(input: string) {
  const [, order, ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return order
    .map((_, day) => {
      const open = order.slice(0, day + 1)
      let slowest = 0
      for (const start of open) {
        const time = new Map(open.map((station) => [station, station === start ? 0 : Infinity]))
        for (let round = 0; round < open.length; round++) {
          for (const [a, b, t] of lines) {
            if (!time.has(a) || !time.has(b)) continue
            time.set(b, Math.min(time.get(b)!, time.get(a)! + t))
            time.set(a, Math.min(time.get(a)!, time.get(b)! + t))
          }
        }
        slowest = Math.max(slowest, ...time.values())
      }
      return slowest === Infinity ? -1 : slowest
    })
    .join(" ")
}
