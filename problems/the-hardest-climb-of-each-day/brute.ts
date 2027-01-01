function solve(input: string) {
  const [[n, d], climbs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many climbs for this way")
  let best = Infinity
  for (let cuts = 0; cuts < 2 ** (n - 1); cuts++) {
    const days = [[climbs[0]]]
    for (let i = 1; i < n; i++) {
      if ((cuts >> (i - 1)) & 1) days.push([])
      days[days.length - 1].push(climbs[i])
    }
    if (days.length === d) best = Math.min(best, days.reduce((sum, day) => sum + Math.max(...day), 0))
  }
  return String(best === Infinity ? -1 : best)
}
