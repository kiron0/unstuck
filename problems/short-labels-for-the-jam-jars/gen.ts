function build(names: string[]) {
  const different = [...new Set(names)]
  return `${different.length}\n${different.join("\n")}`
}

function word(random: Random, length: number, letters: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, letters))).join("")
}

function small(random: Random) {
  const letters = random(1, 3)
  return build(Array.from({ length: random(1, 6) }, () => word(random, random(1, 5), letters)))
}

function large(random: Random) {
  const letters = random(1, 3)
  const top = [3, 12, 60][random(0, 2)]
  const start = word(random, random(0, 50000), 2)
  return build([start + "a", ...Array.from({ length: Math.floor(140000 / top) }, () => word(random, random(1, top), letters))])
}

function edges(random: Random) {
  const deep = "a".repeat(600)
  const count = (i: number) => [676, 26, 1].map((size) => String.fromCharCode(97 + (Math.floor(i / size) % 26))).join("")
  return [
    build(["a"]),
    build(["abcdef"]),
    build(["a", "ab"]),
    build(["ab", "a"]),
    build(["ab", "ac", "ad"]),
    build(["aaa", "aab", "aac", "b"]),
    build(["a".repeat(200000)]),
    build(["a".repeat(99999) + "b", "a".repeat(99999) + "c"]),
    build(Array.from({ length: 600 }, (_, i) => deep.slice(0, i + 1))),
    build(Array.from({ length: 300 }, (_, i) => deep.slice(0, 590) + count(i))),
    build(Array.from({ length: 17576 }, (_, i) => count(i))),
    build(Array.from({ length: 40000 }, () => word(random, 5, 26))),
  ]
}
