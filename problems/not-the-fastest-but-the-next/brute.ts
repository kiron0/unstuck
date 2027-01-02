function solve(input: string) {
  const [[n, m, minutes, change], ...streets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 1000000) throw new Error("Too many squares for this way")
  let here = new Map([[1, new Set([0])]])
  const arrivals = new Set<number>()
  while (arrivals.size < 2) {
    const next = new Map<number, Set<number>>()
    for (const [a, b] of [...streets, ...streets.map(([x, y]) => [y, x])]) {
      for (const time of here.get(a) ?? []) {
        let leave = time
        while (Math.floor(leave / change) % 2 === 1) leave++
        if (!next.has(b)) next.set(b, new Set())
        next.get(b)!.add(leave + minutes)
        if (b === n) arrivals.add(leave + minutes)
      }
    }
    here = next
  }
  return Math.max(...arrivals)
}
