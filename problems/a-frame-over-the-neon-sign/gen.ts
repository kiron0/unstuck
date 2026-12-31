function build(random: Random, text: string, q: number) {
  const frames = Array.from({ length: q }, () => [random(1, text.length), random(1, text.length)].sort((a, b) => a - b).join(" "))
  return [`${text.length} ${q}`, text, ...frames].join("\n")
}

function letters(random: Random, n: number, kinds: number) {
  return Array.from({ length: n }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function small(random: Random) {
  return build(random, letters(random, random(1, 12), random(1, 4)), random(1, 6))
}

function large(random: Random) {
  return build(random, letters(random, 2000, 2), 100000)
}

function edges(random: Random) {
  const half = letters(random, 1000, 3)
  return [
    "1 1\nz\n1 1",
    "2 3\nbb\n1 2\n1 1\n2 2",
    build(random, "a".repeat(2000), 100000),
    build(random, "ab".repeat(1000), 100000),
    build(random, letters(random, 2000, 26), 100000),
    build(random, half + [...half].reverse().join(""), 100000),
    build(random, "a".repeat(999) + "b" + "a".repeat(1000), 100000),
    build(random, letters(random, 80, 2), 300),
    build(random, "abba".repeat(20), 300),
  ]
}
