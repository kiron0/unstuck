function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function build(signs: string[], name: string) {
  return [signs.length, ...signs, name].join("\n")
}

function list(length: number, sign: (i: number) => string) {
  return Array.from({ length }, (_, i) => sign(i))
}

function small(random: Random) {
  const width = random(1, 7)
  const kinds = random(1, 3)
  return build(
    list(random(1, 4), () => word(random, width, kinds)),
    word(random, random(1, 4), kinds),
  )
}

function large(random: Random) {
  return build(
    list(1000, () => word(random, 1000, 26)),
    word(random, 400, 26),
  )
}

function edges(random: Random) {
  return [
    build(["a"], "a"),
    build(["a"], "b"),
    build(["a", "b"], "ab"),
    build(["ab", "ba"], "aba"),
    build(["aaaa", "aaaa"], "aa"),
    build(list(1000, () => "a".repeat(1000)), "a".repeat(1000)),
    build(list(1000, () => "a".repeat(1000)), "a".repeat(500)),
    build(list(1000, () => "a".repeat(999)), "a".repeat(1000)),
    build(list(1000, () => "z".repeat(1000)), "y"),
    build([word(random, 1000, 2)], word(random, 500, 2)),
    build(list(1000, () => word(random, 1, 26)), "q"),
    build(list(1000, () => word(random, 1000, 3)), word(random, 700, 3)),
  ]
}
