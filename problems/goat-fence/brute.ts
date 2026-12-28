function solve(input: string) {
  const [, ...posts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let area = 0
  const touched = new Set<number>()
  posts.forEach(([ax, ay], a) => {
    posts.forEach(([bx, by], b) => {
      if (a === b) return
      const turns = posts.map(([x, y]) => (bx - ax) * (y - ay) - (by - ay) * (x - ax))
      if (turns.some((turn) => turn < 0)) return
      const line = posts.filter((_, i) => turns[i] === 0)
      turns.forEach((turn, i) => turn === 0 && touched.add(i))
      const ahead = line.every(([x, y]) => (x - ax) * (bx - ax) + (y - ay) * (by - ay) >= 0)
      const behind = line.every(([x, y]) => (x - bx) * (ax - bx) + (y - by) * (ay - by) >= 0)
      if (ahead && behind) area += ax * by - bx * ay
    })
  })
  return `${area} ${touched.size}`
}
