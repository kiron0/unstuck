function solve(input: string) {
  const parts = input.trim().split("\n")[1].split(" ").map(Number)
  if (parts.reduce((sum, length) => sum + length, 0) > 100000) throw new Error("Too many points for this way")
  const trail = new Set(["0 0"])
  let x = 0
  let y = 0
  let [dx, dy] = [0, 1]
  for (let part = 0; part < parts.length; part++) {
    for (let step = 0; step < parts[part]; step++) {
      x += dx
      y += dy
      const point = `${x} ${y}`
      if (trail.has(point)) return part + 1
      trail.add(point)
    }
    ;[dx, dy] = [-dy, dx]
  }
  return 0
}
