function solve(input: string) {
  const lines = input.trim().split("\n")
  const [n, q] = lines[0].split(" ").map(Number)
  const things = lines.slice(1, n + 1).map((line) => line.split(" "))
  const texts = lines.slice(n + 1)

  return texts.map((text) => "-").join("\n")
}
