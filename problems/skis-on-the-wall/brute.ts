function solve(input: string) {
  const [[n, q], skis, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 500000) throw new Error("Too many skis for this way")
  return questions.map(([l, r, k]) => skis.slice(l - 1, r).sort((one, other) => one - other)[k - 1]).join("\n")
}
