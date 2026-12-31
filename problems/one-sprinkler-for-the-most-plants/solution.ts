function solve(input: string) {
  const [[, r], ...plants] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let most = 1
  for (const [ax, ay] of plants) {
    for (const [bx, by] of plants) {
      const dx = bx - ax
      const dy = by - ay
      const apart = dx * dx + dy * dy
      const room = 4 * r * r - apart
      if (apart === 0 || room < 0) continue

      let count = 0
      for (const [px, py] of plants) {
        const qx = px - ax
        const qy = py - ay
        const left = qx * qx + qy * qy - qx * dx - qy * dy
        const right = dx * qy - dy * qx
        if (left * Math.abs(left) * apart <= right * Math.abs(right) * room) count++
      }
      most = Math.max(most, count)
    }
  }

  return String(most)
}
