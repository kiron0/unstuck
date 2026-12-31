function solve(input: string) {
  const [[n], ...streets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many streets for this way")
  const between = (value: number, one: number, other: number) => Math.min(one, other) <= value && value <= Math.max(one, other)
  const east = streets.filter(([, y1, , y2]) => y1 === y2)
  const north = streets.filter(([x1, , x2]) => x1 === x2)
  let crossings = 0
  for (const [x1, y, x2] of east) {
    for (const [x, y1, , y2] of north) if (between(x, x1, x2) && between(y, y1, y2)) crossings++
  }
  return crossings
}
