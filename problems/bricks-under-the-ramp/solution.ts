function bricks([n, m, a, b]: bigint[]) {
  let total = 0n
  for (;;) {
    total += ((n * (n - 1n)) / 2n) * (a / m)
    a %= m
    total += n * (b / m)
    b %= m

    const end = a * n + b
    if (end < m) return total
    n = end / m
    b = end % m
    ;[a, m] = [m, a]
  }
}

function solve(input: string) {
  const [, ...ramps] = input.trim().split("\n").map((line) => line.split(" ").map(BigInt))

  return ramps.map(bricks).join("\n")
}
