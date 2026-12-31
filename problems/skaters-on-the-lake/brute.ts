function solve(input: string) {
  const [[n, q], ...points] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 5000000) throw new Error("Too many sides for this way")
  const corners = points.slice(0, n)
  return points.slice(n).map(([x, y]) => {
    let lowest = Infinity
    corners.forEach(([ax, ay], i) => {
      const [bx, by] = corners[(i + 1) % n]
      lowest = Math.min(lowest, (bx - ax) * (y - ay) - (by - ay) * (x - ax))
    })
    return lowest > 0 ? "ice" : lowest === 0 ? "shore" : "land"
  }).join("\n")
}
