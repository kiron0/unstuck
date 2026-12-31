function solve(input: string) {
  const [[n, q], beams, ...plan] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 60 || q > 200) throw new Error("Too many beams for this way")
  const join = (a: number, b: number): number => (b === 0 ? a : join(b, a % b))
  const answers: string[] = []
  for (const [kind, a, b, x] of plan) {
    if (kind === 2) {
      beams[a - 1] = b
      continue
    }
    const stretch = beams.slice(a - 1, b)
    const swapped = stretch.map((_, i) => [...stretch.slice(0, i), x, ...stretch.slice(i + 1)])
    answers.push([stretch, ...swapped].some((list) => list.reduce(join, 0) === x) ? "yes" : "no")
  }
  return answers.join("\n")
}
