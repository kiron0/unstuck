function solve(input: string) {
  const [[r], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return lines
    .slice(r)
    .map(([top, left, bottom, right]) => {
      let flowers = 0
      for (let i = top; i <= bottom; i++) for (let j = left; j <= right; j++) flowers += lines[i - 1][j - 1]
      return flowers
    })
    .join("\n")
}
