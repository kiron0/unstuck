function commonDivisor(a: number, b: number): number {
  return b === 0 ? a : commonDivisor(b, a % b)
}

function withoutCommonDivisor(size: number) {
  let count = size
  let rest = size
  for (let factor = 2; factor * factor <= rest; factor++) {
    if (rest % factor !== 0) continue
    count -= count / factor
    while (rest % factor === 0) rest /= factor
  }
  if (rest > 1) count -= count / rest
  return count
}

function solve(input: string) {
  const [, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return questions.map(([a, m]) => withoutCommonDivisor(m / commonDivisor(a, m))).join("\n")
}
