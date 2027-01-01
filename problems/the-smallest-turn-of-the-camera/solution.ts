function cross(a: number[], b: number[]) {
  return a[0] * b[1] - a[1] * b[0]
}

function lower([x, y]: number[]) {
  return y < 0 || (y === 0 && x < 0) ? 1 : 0
}

function solve(input: string) {
  const [[n], ...towers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const order = towers.map((_, i) => i)
  order.sort((a, b) => lower(towers[a]) - lower(towers[b]) || -cross(towers[a], towers[b]))

  let best = [-1, 0]
  let pair = [n, n]
  function check(a: number, b: number) {
    const [one, other] = [towers[a], towers[b]]
    const turn = [one[0] * other[0] + one[1] * other[1], Math.abs(cross(one, other))]
    const names = [Math.min(a, b), Math.max(a, b)]
    const side = cross(best, turn)
    if (side > 0) return
    if (side === 0 && pair[0] < n && (names[0] - pair[0] || names[1] - pair[1]) >= 0) return
    best = turn
    pair = names
  }

  for (let i = 0; i < n; i++) check(order[i], order[(i + 1) % n])

  return pair.map((tower) => tower + 1).join(" ")
}
