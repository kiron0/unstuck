function solve(input: string) {
  const [[n, , limit], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const total = paths.reduce((sum, [, , count]) => sum + count, n)
  if (total > 100000) throw new Error("Too many signposts for this way")
  const near: number[][] = Array.from({ length: total + 1 }, () => [])
  let points = n
  for (const [a, b, count] of paths) {
    let before = a
    for (let i = 0; i <= count; i++) {
      const point = i === count ? b : ++points
      near[before].push(point)
      near[point].push(before)
      before = point
    }
  }
  const steps = new Map([[1, 0]])
  const list = [1]
  for (const point of list) {
    if (steps.get(point) === limit) continue
    for (const other of near[point]) {
      if (steps.has(other)) continue
      steps.set(other, steps.get(point)! + 1)
      list.push(other)
    }
  }
  return String(list.length)
}
