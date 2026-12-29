function solve(input: string) {
  const [[n], ...points] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (points.some((point) => point.some((value) => Math.abs(value) > 1000))) throw new Error("Too far away for this way")
  const corners = points.slice(0, n)
  const sides = corners.map((corner, i) => [corner, corners[(i + 1) % n]])
  const far = 5000
  const turn = ([ax, ay]: number[], [bx, by]: number[], [cx, cy]: number[]) => Math.sign((bx - ax) * (cy - ay) - (by - ay) * (cx - ax))
  const length = ([ax, ay]: number[], [bx, by]: number[]) => Math.hypot(ax - bx, ay - by)
  return points
    .slice(n)
    .map((drone) => {
      const coast = sides.some(([one, other]) => turn(one, other, drone) === 0 && Math.abs(length(one, drone) + length(drone, other) - length(one, other)) < 1e-9)
      if (coast) return "Coast"
      const away = [drone[0] + far * 2, drone[1] + 1]
      const beyond = [drone[0] + far * 2 * 3000, drone[1] + 3000]
      const crossings = sides.filter(
        ([one, other]) => turn(drone, away, one) !== turn(drone, away, other) && turn(one, other, drone) !== turn(one, other, beyond),
      )
      return crossings.length % 2 ? "Land" : "Water"
    })
    .join("\n")
}
