function solve(input: string) {
  const [, ...people] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  people.sort((one, other) => other[0] - one[0] || one[1] - other[1])

  const line: number[] = []
  for (const [height, front] of people) line.splice(front, 0, height)

  return line.join(" ")
}
