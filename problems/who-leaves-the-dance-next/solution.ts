function leaver(n: number, k: number): number {
  if (n === 1) return 1
  if (2 * k <= n) return 2 * k

  const gone = Math.floor(n / 2)
  const place = leaver(n - gone, k - gone)
  return n % 2 === 0 ? 2 * place - 1 : place === 1 ? n : 2 * place - 3
}

function solve(input: string) {
  const [, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  return questions.map(([n, k]) => leaver(n, k)).join("\n")
}
