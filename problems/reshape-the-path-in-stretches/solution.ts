function solve(input: string) {
  const [, now, wanted] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const changes = [...wanted.map((height, i) => height - now[i]), 0]
  let steps = 0
  let before = 0
  for (const change of changes) {
    steps += Math.max(0, change - before)
    before = change
  }
  return steps
}
