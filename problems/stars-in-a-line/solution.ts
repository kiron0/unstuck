function solve(input: string) {
  const [, ...stars] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let most = 0
  let lines = 0
  stars.forEach(([x, y], i) => {
    const seen = new Map<number, number>()
    for (const [otherX, otherY] of stars.slice(i + 1)) {
      const divisor = common(Math.abs(otherX - x), Math.abs(otherY - y))
      let dx = (otherX - x) / divisor
      let dy = (otherY - y) / divisor
      if (dx < 0 || (dx === 0 && dy < 0)) {
        dx = -dx
        dy = -dy
      }
      const direction = dx * 100000000 + dy
      seen.set(direction, (seen.get(direction) ?? 1) + 1)
    }
    for (const amount of seen.values()) {
      if (amount > most) {
        most = amount
        lines = 0
      }
      if (amount === most) lines++
    }
  })

  return `${most} ${lines}`
}

function common(one: number, other: number) {
  while (other) [one, other] = [other, one % other]
  return one
}
