function text(length: number, letter: (i: number) => number) {
  return Array.from({ length }, (_, i) => String.fromCharCode(97 + letter(i))).join("")
}

function build(scarf: string, words: string[]) {
  return `${scarf}\n${words.length}\n${words.join("\n")}`
}

function parts(random: Random, scarf: string, amount: number, longest: number) {
  return Array.from({ length: amount }, () => {
    const start = random(0, scarf.length - 1)
    return scarf.slice(start, start + random(1, longest))
  })
}

function small(random: Random) {
  const most = random(0, 2)
  const scarf = text(random(1, 15), () => random(0, most))
  const words = Array.from({ length: random(1, 6) }, () => text(random(1, 5), () => random(0, most)))
  return build(scarf, [...words, ...parts(random, scarf, random(0, 3), 6)])
}

function large(random: Random) {
  const scarf = text(200000, () => random(0, 3))
  return build(scarf, parts(random, scarf, 20000, 18))
}

function edges(random: Random) {
  const n = 200000
  const same = text(n, () => 0)
  const mixed = text(n, () => random(0, 25))
  const short = text(1500, () => random(0, 1))
  return [
    "a\n1\na",
    "a\n2\nb\naa",
    "abc\n3\nabc\nbc\nc",
    "aaaa\n4\na\na\naaaa\naaa",
    build(same, [same]),
    build(same, Array.from({ length: 632 }, (_, i) => "a".repeat(i + 1)).slice(0, 631)),
    build(same, Array.from({ length: 100000 }, () => "a")),
    build(mixed, Array.from({ length: 100000 }, () => text(2, () => random(0, 25)))),
    build(text(n, (i) => (i % 2 ? 1 : 0)), [text(n / 2, (i) => (i % 2 ? 1 : 0)), text(n / 2, (i) => (i % 2 ? 0 : 1))]),
    build(same, ["a".repeat(99999) + "b", "a".repeat(100000)]),
    build(short, parts(random, short, 300, 12)),
    build(short, parts(random, short, 60, 400)),
  ]
}
