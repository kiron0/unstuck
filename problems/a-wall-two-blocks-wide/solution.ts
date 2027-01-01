const LIMIT = 1000000007

function solve(input: string) {
  const [, ...heights] = input.trim().split("\n").map(Number)
  const top = heights.reduce((most, height) => Math.max(most, height))
  const wide = new Float64Array(top + 1)
  const split = new Float64Array(top + 1)
  wide[1] = 1
  split[1] = 1

  for (let height = 2; height <= top; height++) {
    wide[height] = (2 * wide[height - 1] + split[height - 1]) % LIMIT
    split[height] = (wide[height - 1] + 4 * split[height - 1]) % LIMIT
  }

  return heights.map((height) => (wide[height] + split[height]) % LIMIT).join("\n")
}
