function build(heights: number[], questions: number[][]) {
  return [[heights.length, questions.length], heights, ...questions].map((line) => line.join(" ")).join("\n")
}

function list<T>(length: number, item: (i: number) => T) {
  return Array.from({ length }, (_, i) => item(i))
}

function part(random: Random, n: number) {
  const a = random(1, n)
  const b = random(1, n)
  return [Math.min(a, b), Math.max(a, b)]
}

function small(random: Random) {
  const n = random(1, 12)
  const top = random(1, 9)
  return build(list(n, () => random(1, top)), list(random(1, 12), () => part(random, n)))
}

function large(random: Random) {
  const n = 200000
  const top = 1000000000
  const slope = [0, 1, 4000][random(0, 2)]
  return build(list(n, (i) => Math.min(top, random(1, slope > 0 ? 1000000 : top) + slope * i)), list(n, () => part(random, n)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build([5], [[1, 1]]),
    build([1, 3], [[1, 2]]),
    build([3, 1], [[1, 2], [1, 1], [2, 2]]),
    build([2, 2, 2], [[1, 3], [2, 3]]),
    build([4, 1, 4, 2, 5, 5], [[1, 6], [1, 4], [2, 4], [2, 6]]),
    build([top, ...list(n - 1, () => 1)], list(n, (i) => [1, i + 1])),
    build(list(n, (i) => i + 1), list(n, (i) => [1, n - i])),
    build(list(n, (i) => n - i), list(n, (i) => [i + 1, n])),
    build(list(n, () => 7), [[1, n]]),
    build(list(2000, () => random(1, 50)), list(2000, () => part(random, 2000))),
  ]
}
