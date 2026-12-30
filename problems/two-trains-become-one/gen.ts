function text(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function mix(random: Random, first: string, second: string) {
  const out: string[] = []
  let i = 0
  let j = 0
  while (i + j < first.length + second.length) {
    const left = first.length - i
    out.push(random(1, left + second.length - j) <= left ? first[i++] : second[j++])
  }
  return out
}

function build(random: Random, n: number, m: number, kinds: number, swaps = 0) {
  const first = text(random, n, kinds)
  const second = text(random, m, kinds)
  const train = mix(random, first, second)
  for (let i = 0; i < swaps; i++) {
    const place = random(1, train.length - 1)
    ;[train[place], train[place - 1]] = [train[place - 1], train[place]]
  }
  return `${first}\n${second}\n${train.join("")}`
}

function small(random: Random) {
  return build(random, random(1, 7), random(1, 7), random(1, 4), random(0, 3) ? 0 : 1)
}

function large(random: Random) {
  return build(random, 2000, 2000, 2)
}

function edges(random: Random) {
  const n = 2000
  return [
    "a\na\naa",
    "a\nb\nba",
    "a\nb\nbb",
    `${"a".repeat(n)}\n${"a".repeat(n)}\n${"a".repeat(2 * n)}`,
    `${"ab".repeat(n / 2)}\n${"ab".repeat(n / 2)}\n${"aabb".repeat(n / 2)}`,
    `${"a".repeat(n)}\n${"b".repeat(n)}\n${"b".repeat(n)}${"a".repeat(n)}`,
    build(random, n, 1, 2),
    build(random, 1, n, 1),
    build(random, n, n, 26),
    build(random, n, n, 2, 1),
    build(random, 400, 500, 2),
    build(random, 500, 500, 3),
    build(random, 450, 450, 2, 2),
  ]
}
