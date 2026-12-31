function solve(input: string) {
  const [[n, q], slides, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 4000000) throw new Error("Too many slides for this way")
  return questions.map(([x, limit]) => {
    let best = -1
    for (const slide of slides) if (slide <= limit) best = Math.max(best, slide ^ x)
    return best
  }).join("\n")
}
