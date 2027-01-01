const alphabet = "abcdefghijklmnopqrstuvwxyz"

function text(length: number, letter: (i: number) => number) {
  return Array.from({ length }, (_, i) => alphabet[letter(i)]).join("")
}

function build(word: string, levers: number[][]) {
  return [`${word.length} ${levers.length}`, word, ...levers.map((lever) => lever.join(" "))].join("\n")
}

function list(length: number, lever: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => lever(i))
}

function small(random: Random) {
  const n = random(1, 7)
  const kinds = random(0, 1) ? 3 : 26
  return build(text(n, () => random(0, kinds - 1)), list(random(0, n + 1), () => [random(1, n), random(1, n)]))
}

function large(random: Random) {
  const n = 200000
  return build(text(n, () => random(0, 25)), list(110000, () => [random(1, n), random(1, n)]))
}

function edges(random: Random) {
  const n = 200000
  const word = text(n, () => random(0, 25))
  const back = text(n, (i) => 25 - Math.floor((i * 26) / n))
  return [
    "1 0\nq",
    "1 1\nq\n1 1",
    "2 1\nba\n2 1",
    "2 2\nba\n1 2\n2 1",
    build(word, []),
    build(back, list(n - 1, (i) => [i + 1, i + 2])),
    build(back, list(n - 1, (i) => [n - i - 1, n - i])),
    build(back, list(n - 1, (i) => [n - i, n - i - 1])),
    build(word, list(n - 1, (i) => [1, i + 2])),
    build(word, list(n - 2, (i) => [i + 1, i + 3])),
    build(back, list(n / 2, (i) => [i + 1, n - i])),
    build(word, list(n, () => [random(1, n), random(1, n)])),
    build(text(n, () => 0), list(n, () => [random(1, n), random(1, n)])),
  ]
}
