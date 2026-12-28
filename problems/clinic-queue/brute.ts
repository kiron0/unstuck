function solve(input: string) {
  const [[n], ...patients] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const visit = (left: number[][], now: number): number => {
    if (left.length === 0) return 0
    return Math.min(
      ...left.map(([time, worry], i) => {
        const others = left.filter((_, j) => j !== i)
        return (now + time) * worry + visit(others, now + time)
      }),
    )
  }
  return visit(patients, 0)
}
