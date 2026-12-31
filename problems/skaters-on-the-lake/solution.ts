type Point = number[]

function turn(a: Point, b: Point, c: Point) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
}

function solve(input: string) {
  const [[n], ...points] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const corners = points.slice(0, n)

  const place = (skater: Point) => {
    const first = turn(corners[0], corners[1], skater)
    const last = turn(corners[0], corners[n - 1], skater)
    if (first < 0 || last > 0) return "land"

    let low = 1
    let high = n - 1
    while (high - low > 1) {
      const middle = (low + high) >> 1
      if (turn(corners[0], corners[middle], skater) >= 0) low = middle
      else high = middle
    }

    const side = turn(corners[low], corners[low + 1], skater)
    if (side < 0) return "land"
    return side === 0 || first === 0 || last === 0 ? "shore" : "ice"
  }

  return points.slice(n).map(place).join("\n")
}
