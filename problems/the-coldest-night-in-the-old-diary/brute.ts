function solve(input: string) {
  const [[n, q], temperatures, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 1000000) throw new Error("Too many nights for this way")
  return questions
    .map(([first, last]) => {
      const stretch = temperatures.slice(first - 1, last)
      const cold = stretch.reduce((one, other) => Math.min(one, other))
      return `${first + stretch.indexOf(cold)} ${cold}`
    })
    .join("\n")
}
