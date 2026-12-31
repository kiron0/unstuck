function solve(input: string) {
  const [first, ...songs] = input.trim().split("\n")
  const [, k] = first.split(" ").map(Number)

  return songs
    .slice(0, k)
    .map((song) => `${song} 1`)
    .join("\n")
}
