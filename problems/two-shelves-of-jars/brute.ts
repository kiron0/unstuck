function solve(input: string) {
  const [[n, m, q], one, two, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if ((n + m) * q > 1000000) throw new Error("Too many jars for this way")
  return questions
    .map(([a, b, c, d, k]) => [...one.slice(a - 1, b), ...two.slice(c - 1, d)].sort((x, y) => x - y)[k - 1])
    .join("\n")
}
