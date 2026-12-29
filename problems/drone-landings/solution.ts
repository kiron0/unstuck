function solve(input: string) {
  const [[n], ...points] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const corners = points.slice(0, n)

  const place = ([x, y]: number[]) => {
    let inside = false
    for (let i = 0; i < n; i++) {
      const [x1, y1] = corners[i]
      const [x2, y2] = corners[i + 1 < n ? i + 1 : 0]
      const turn = (x2 - x1) * (y - y1) - (y2 - y1) * (x - x1)
      if (turn === 0 && between(x1, x, x2) && between(y1, y, y2)) return "Coast"
      const crosses = y1 > y !== y2 > y
      if (crosses && turn > 0 === y2 > y1) inside = !inside
    }
    return inside ? "Land" : "Water"
  }

  return points.slice(n).map(place).join("\n")
}

function between(one: number, value: number, other: number) {
  return Math.min(one, other) <= value && value <= Math.max(one, other)
}
