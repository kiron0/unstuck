function solve(input: string) {
  const [[n], chairs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const red = chairs.reduce((sum, chair) => sum + chair, 0)
  let inside = chairs.slice(0, red).reduce((sum, chair) => sum + chair, 0)
  let best = inside

  for (let start = 0; start < n; start++) {
    inside += chairs[(start + red) % n] - chairs[start]
    best = Math.max(best, inside)
  }

  return red - best
}
