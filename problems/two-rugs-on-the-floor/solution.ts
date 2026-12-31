function covered([x1, y1, x2, y2, x3, y3, x4, y4]: number[]) {
  const first = (x2 - x1) * (y2 - y1)
  const second = (x4 - x3) * (y4 - y3)

  const width = Math.min(x2, x4) - Math.max(x1, x3)
  const height = Math.min(y2, y4) - Math.max(y1, y3)
  const shared = Math.max(0, width) * Math.max(0, height)

  return first + second - shared
}

function solve(input: string) {
  const [, ...rooms] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  return rooms.map(covered).join("\n")
}
