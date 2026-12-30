function solve(input: string) {
  const [a, b] = input.trim().split(" ").map(Number)

  const lit = (count: number) => {
    let lamps = 0
    for (let half = 1; half < count; half *= 2) {
      const round = 2 * half
      const rest = count % round
      lamps += ((count - rest) / round) * half + Math.max(0, rest - half)
    }
    return lamps
  }

  return lit(b + 1) - lit(a)
}
