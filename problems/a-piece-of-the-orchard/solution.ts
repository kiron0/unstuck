function solve(input: string) {
  const [, ...corners] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let sum = 0
  let border = 0
  let [x, y] = corners[corners.length - 1]
  for (const [nextX, nextY] of corners) {
    sum += x * nextY - nextX * y
    border += common(Math.abs(nextX - x), Math.abs(nextY - y))
    x = nextX
    y = nextY
  }

  const twice = Math.abs(sum)
  const inside = (twice - border + 2) / 2

  return `${inside} ${border}`
}

function common(one: number, other: number) {
  while (other) [one, other] = [other, one % other]
  return one
}
