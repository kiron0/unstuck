function solve(input: string) {
  const [, ...boats] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let best = Infinity
  boats.forEach(([x, y], i) => {
    for (let j = 0; j < i; j++) best = Math.min(best, (x - boats[j][0]) ** 2 + (y - boats[j][1]) ** 2)
  })
  return best
}
