function solve(input: string) {
  const [[n], log] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("The log is too long for this way")
  const top = Math.max(...log.map((song) => log.filter((other) => other === song).length))
  let shortest = n
  for (let start = 0; start < n; start++) {
    const counts = new Map<number, number>()
    for (let end = start; end < n; end++) {
      const count = (counts.get(log[end]) ?? 0) + 1
      counts.set(log[end], count)
      if (count < top) continue
      shortest = Math.min(shortest, end - start + 1)
      break
    }
  }
  return String(shortest)
}
