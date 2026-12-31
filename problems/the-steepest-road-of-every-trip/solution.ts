function solve(input: string) {
  const [[n], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  roads.sort((p, q) => p[2] - q[2])

  const above = Array.from({ length: n + 1 }, (_, i) => i)
  const sizes = new Array<number>(n + 1).fill(1)
  const find = (village: number) => {
    while (above[village] !== village) {
      above[village] = above[above[village]]
      village = above[village]
    }
    return village
  }

  let total = 0
  for (const [a, b, steep] of roads) {
    let top = find(a)
    let other = find(b)
    total += steep * sizes[top] * sizes[other]

    if (sizes[top] < sizes[other]) [top, other] = [other, top]
    above[other] = top
    sizes[top] += sizes[other]
  }

  return String(total)
}
