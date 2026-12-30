function solve(input: string) {
  const [[n, m], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m > 14) throw new Error("Too many roads for this way")
  let fewest = m
  for (let closed = 0; closed < 2 ** m; closed++) {
    const count = roads.filter((_, i) => (closed >> i) & 1).length
    if (count >= fewest) continue
    const reached = new Set([1])
    for (const castle of reached) {
      roads.forEach(([a, b], i) => {
        if (a === castle && !((closed >> i) & 1)) reached.add(b)
      })
    }
    if (!reached.has(n)) fewest = count
  }
  return fewest
}
