function solve(input: string) {
  const [[n], ...towers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const turn = (one: number[], other: number[]) => one[0] * other[1] - one[1] * other[0]
  const lower = ([x, y]: number[]) => (y < 0 || (y === 0 && x < 0) ? 1 : 0)
  const inView = (start: number[], tower: number[]) =>
    turn(start, tower) >= 0 && start[0] * tower[0] + start[1] * tower[1] >= 0

  towers.sort((one, other) => lower(one) - lower(other) || turn(other, one))

  let best = 0
  let to = 0
  for (let from = 0; from < n; from++) {
    to = Math.max(to, from)
    while (to < from + n && inView(towers[from], towers[to % n])) to++
    best = Math.max(best, to - from)
  }
  return best
}
