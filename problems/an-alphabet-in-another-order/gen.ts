function mix<Item>(random: Random, items: Item[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

function build(random: Random, n: number, kinds: number, length: () => number, swaps = 0) {
  const alphabet = mix(random, [..."abcdefghijklmnopqrstuvwxyz"]).slice(0, kinds)
  const codes = Array.from({ length: n }, () => Array.from({ length: length() }, () => String.fromCharCode(65 + random(0, kinds - 1))).join(""))
  const words = codes.sort().map((code) => [...code].map((letter) => alphabet[letter.charCodeAt(0) - 65]).join(""))
  for (let i = 0; i < swaps; i++) {
    const one = random(0, n - 1)
    const other = random(0, n - 1)
    ;[words[one], words[other]] = [words[other], words[one]]
  }
  return [n, ...words].join("\n")
}

function small(random: Random) {
  const most = random(1, 4)
  return build(random, random(1, 9), random(1, 6), () => random(1, most), random(0, 3) ? 0 : 1)
}

function large(random: Random) {
  return build(random, 100000, 26, () => 5)
}

function edges(random: Random) {
  return [
    "1\nz",
    "2\na\na",
    "2\naa\na",
    "2\na\naa",
    "3\nba\nab\nbb",
    `26\n${[..."zyxwvutsrqponmlkjihgfedcba"].join("\n")}`,
    build(random, 100000, 26, () => random(1, 9)),
    build(random, 100000, 1, () => random(1, 9)),
    build(random, 2, 26, () => 250000),
    build(random, 100000, 26, () => 5, 1),
    build(random, 5000, 6, () => random(1, 60)),
    build(random, 5000, 5, () => random(1, 12), 1),
    `2\n${"a".repeat(249999)}b\n${"a".repeat(250000)}`,
  ]
}
