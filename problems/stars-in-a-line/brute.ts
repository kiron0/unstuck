function solve(input: string) {
  const [[n], ...stars] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 150) throw new Error("Too many stars for this way")
  const lines = new Map<string, number>()
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      const [[ax, ay], [bx, by]] = [stars[i], stars[j]]
      const on = stars.flatMap(([x, y], star) => ((bx - ax) * (y - ay) === (by - ay) * (x - ax) ? [star] : []))
      lines.set(on.join(" "), on.length)
    }
  }
  const most = Math.max(...lines.values())
  return `${most} ${[...lines.values()].filter((amount) => amount === most).length}`
}
