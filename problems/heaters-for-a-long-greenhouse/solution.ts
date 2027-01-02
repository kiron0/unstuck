function solve(input: string) {
  const [[n], ranges] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const reach = new Array<number>(n + 1).fill(0)
  ranges.forEach((range, i) => {
    const from = Math.max(0, i - range)
    reach[from] = Math.max(reach[from] ?? 0, i + range)
  })

  let heaters = 0
  let warm = 0
  let farthest = 0
  for (let place = 0; place < n; place++) {
    farthest = Math.max(farthest, reach[place])
    if (place < warm) continue
    if (farthest === warm) return -1
    warm = farthest
    heaters++
  }
  return heaters
}
