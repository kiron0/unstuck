function solve(input: string) {
  const lines = input.trim().split("\n")
  const [n, m] = lines[0].split(" ").map(Number)
  if (n * m > 100000 || input.length > 20000) throw new Error("Too many pairs for this way")
  const starts = lines.slice(1, n + 1).sort((a, b) => a.length - b.length)
  const words = lines[n + 1].split(" ")
  return words.map((word) => starts.find((start) => word.startsWith(start)) ?? word).join(" ")
}
