function solve(input: string) {
  const [[n], ...stars] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const first = stars.slice(0, n)
  const second = stars.slice(n)
  const places = new Set(second.map(([x, y]) => `${x} ${y}`))
  const [[startX, startY], [otherX, otherY]] = first
  const ux = otherX - startX
  const uy = otherY - startY
  const length = ux * ux + uy * uy
  const turnWith = (vx: number, vy: number) => [vx * ux + vy * uy, vy * ux - vx * uy]

  let ways = 0
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const vx = second[j][0] - second[i][0]
      const vy = second[j][1] - second[i][1]
      if (i === j || vx * vx + vy * vy !== length) continue
      const [cos, sin] = turnWith(vx, vy)
      const fits = first.every(([x, y]) => {
        const newX = second[i][0] + ((x - startX) * cos - (y - startY) * sin) / length
        const newY = second[i][1] + ((x - startX) * sin + (y - startY) * cos) / length
        return places.has(`${newX} ${newY}`)
      })
      if (fits) ways++
    }
  }
  return ways
}
