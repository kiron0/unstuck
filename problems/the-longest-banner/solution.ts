function solve(input: string) {
  const [, ...poles] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const area = (a: number[], b: number[], c: number[]) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const apart = (a: number[], b: number[]) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2

  const half = (points: number[][]) => {
    const line: number[][] = []
    for (const point of points) {
      while (line.length > 1 && area(line[line.length - 2], line[line.length - 1], point) <= 0) line.pop()
      line.push(point)
    }
    return line.slice(0, -1)
  }

  poles.sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const hull = [...half(poles), ...half([...poles].reverse())]
  const corners = hull.length
  let far = 1
  let best = 0

  for (let i = 0; i < corners; i++) {
    const one = hull[i]
    const other = hull[(i + 1) % corners]
    while (area(one, other, hull[(far + 1) % corners]) > area(one, other, hull[far])) far = (far + 1) % corners
    best = Math.max(best, apart(one, hull[far]), apart(other, hull[far]))
  }

  return best
}
