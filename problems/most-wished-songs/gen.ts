function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function build(k: number, songs: string[]) {
  return [`${songs.length} ${Math.min(k, new Set(songs).size)}`, ...songs].join("\n")
}

function wishes(random: Random, n: number, k: number, names: string[]) {
  return build(k, Array.from({ length: n }, () => names[Math.min(random(0, names.length - 1), random(0, names.length - 1))]))
}

function small(random: Random) {
  const names = Array.from({ length: random(1, 5) }, () => word(random, random(1, 2), 3))
  return wishes(random, random(1, 12), random(1, 5), names)
}

function large(random: Random) {
  return wishes(random, 200000, 1000, Array.from({ length: 50000 }, () => word(random, 10, 26)))
}

function edges(random: Random) {
  const n = 200000
  const many = () => Array.from({ length: n }, () => word(random, 10, 26))
  return [
    "1 1\na",
    "2 2\nb\na",
    build(1, Array<string>(n).fill("zzzzzzzzzz")),
    build(n, many()),
    build(1, many()),
    build(26, Array.from({ length: n }, (_, i) => String.fromCharCode(122 - (i % 26)))),
    build(3, ["constructor", "tostring", "valueof", "tostring"].map((name) => name.slice(0, 10))),
    wishes(random, 200, 40, Array.from({ length: 60 }, () => word(random, 2, 4))),
  ]
}
