function solve(input: string) {
  const [, ...homes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const sums = [Infinity, -Infinity]
  const gaps = [Infinity, -Infinity]
  for (const [x, y] of homes) {
    sums[0] = Math.min(sums[0], x + y)
    sums[1] = Math.max(sums[1], x + y)
    gaps[0] = Math.min(gaps[0], x - y)
    gaps[1] = Math.max(gaps[1], x - y)
  }

  const longest = ([x, y]: number[]) => {
    const sum = x + y
    const gap = x - y
    return Math.max(sums[1] - sum, sum - sums[0], gaps[1] - gap, gap - gaps[0])
  }

  let host = 0
  let best = Infinity
  homes.forEach((home, i) => {
    const walk = longest(home)
    if (walk < best) {
      best = walk
      host = i + 1
    }
  })
  return `${host} ${best}`
}
