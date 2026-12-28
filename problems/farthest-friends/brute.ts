function solve(input: string) {
  const [[n], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let longest = 0
  let pairs = 0
  for (let start = 1; start <= n; start++) {
    const away = new Map([[start, 0]])
    while (away.size < n) {
      for (const [a, b, c] of paths) {
        if (away.has(a) && !away.has(b)) away.set(b, away.get(a)! + c)
        if (away.has(b) && !away.has(a)) away.set(a, away.get(b)! + c)
      }
    }
    for (const [end, distance] of away) {
      if (end <= start || distance < longest) continue
      if (distance > longest) pairs = 0
      longest = distance
      pairs++
    }
  }
  return `${longest} ${pairs}`
}
