function largestScore(low: number, high: number) {
  let size = 1
  while (Math.floor(low / size) !== Math.floor(high / size)) size *= 2
  return size - 1
}

function solve(input: string) {
  const [, ...rolls] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return rolls.map(([low, high]) => largestScore(low, high)).join("\n")
}
