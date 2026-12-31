function solve(input: string) {
  const [, text, ...lines] = input.trim().split("\n")
  const frames = lines.map((line) => line.split(" ").map(Number))

  return frames.map(([a, b]) => text.slice(a - 1, b).length).join("\n")
}
