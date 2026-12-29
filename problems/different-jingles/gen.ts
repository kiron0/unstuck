function build(length: number, k: number, note: (i: number) => number) {
  return `${Array.from({ length }, (_, i) => String.fromCharCode(97 + note(i))).join("")}\n${k}`
}

function small(random: Random) {
  const length = random(1, 14)
  const most = random(0, 3)
  return build(length, random(1, random(1, length + 2)), () => random(0, most))
}

function large(random: Random) {
  return build(100000, random(1, 20), () => random(0, 25))
}

function edges(random: Random) {
  const n = 100000
  const fibonacci = ["a", "ab"]
  while (fibonacci[1].length < n) fibonacci.splice(0, 2, fibonacci[1], fibonacci[1] + fibonacci[0])
  return [
    "a\n1",
    "z\n2",
    "aaaa\n1",
    "abcd\n1",
    "abcbc\n4",
    build(n, 1, () => 0),
    build(n, n, (i) => i % 26),
    build(n, 1, (i) => (i ? 1 : 0)),
    build(n, 500, (i) => (i < n / 2 ? 0 : 1)),
    build(n, 1, () => random(0, 1)),
    `${fibonacci[1].slice(0, n)}\n1`,
    build(300, 3, () => random(0, 1)),
    build(300, 40, (i) => (i % 97 === 5 ? 2 : i % 3)),
  ]
}
