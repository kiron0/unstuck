function text(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function build(names: string[]) {
  return [names.length, ...names].join("\n")
}

function list(length: number, name: (i: number) => string) {
  return build(Array.from({ length }, (_, i) => name(i)))
}

function small(random: Random) {
  const kinds = [1, 2, 4][random(0, 2)]
  return list(random(1, 9), () => text(random, random(1, 6), kinds))
}

function large(random: Random) {
  return list(100000, () => text(random, 5, 9))
}

function edges(random: Random) {
  const long = text(random, 249999, 26)
  return [
    "1\na",
    "2\na\na",
    "2\nab\na",
    "3\na\nab\nabc",
    list(100000, () => "abcde"),
    list(100000, (i) => String.fromCharCode(97 + (i % 26))),
    build(["a".repeat(500000)]),
    build([long + "a", long + "b"]),
    list(1000, (i) => "a".repeat((i % 999) + 1)),
    list(700, () => text(random, 700, 1)),
    list(700, () => "x".repeat(650) + text(random, 50, 26)),
    list(900, () => text(random, random(1, 12), 3)),
  ]
}
