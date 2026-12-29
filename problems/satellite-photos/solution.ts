function solve(input: string) {
  const [, ...photos] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const heights = [...new Set(photos.flatMap(([, y1, , y2]) => [y1, y2]))].sort((one, other) => one - other)
  const place = new Map(heights.map((height, i) => [height, i]))
  const events = photos.flatMap(([x1, y1, x2, y2]) => {
    const [from, to] = [place.get(y1)!, place.get(y2)!]
    return [
      [x1, from, to, 1],
      [x2, from, to, -1],
    ]
  })
  events.sort((one, other) => one[0] - other[0])

  const count = new Int32Array(4 * heights.length)
  const covered = new Float64Array(4 * heights.length)
  const cover = (node: number, left: number, right: number, from: number, to: number, change: number) => {
    if (to <= left || right <= from) return
    if (from <= left && right <= to) {
      count[node] += change
    } else {
      const middle = (left + right) >> 1
      cover(2 * node, left, middle, from, to, change)
      cover(2 * node + 1, middle, right, from, to, change)
    }
    if (count[node]) covered[node] = heights[right] - heights[left]
    else covered[node] = right - left > 1 ? covered[2 * node] + covered[2 * node + 1] : 0
  }

  let area = 0
  let before = 0
  for (const [x, from, to, change] of events) {
    area += covered[1] * (x - before)
    cover(1, 0, heights.length - 1, from, to, change)
    before = x
  }

  return area
}
