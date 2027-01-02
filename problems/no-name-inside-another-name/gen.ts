function build(names: string[]) {
  const different = [...new Set(names)]
  return `${different.length}\n${different.join("\n")}`
}

function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function small(random: Random) {
  const kinds = random(1, 3)
  const longest = random(2, 6)
  return build(Array.from({ length: random(1, 11) }, () => word(random, random(1, longest), kinds)))
}

function large(random: Random) {
  const text = word(random, 400, random(1, 2) + 1)
  return build(Array.from({ length: 200 }, () => {
    const length = random(1, 30)
    const from = random(0, 400 - length)
    return text.slice(from, from + length)
  }))
}

function edges(random: Random) {
  return [
    build(["a"]),
    build(["ann", "joann"]),
    build(["a", "b", "ab"]),
    build(["ab", "ba", "aba", "bab"]),
    build(["a", "ba", "bab", "cbabc", "c", "bc"]),
    build(Array.from({ length: 30 }, (_, i) => "z".repeat(i + 1))),
    build(Array.from({ length: 200 }, (_, i) => String.fromCharCode(97 + (i % 26)) + String.fromCharCode(97 + Math.floor(i / 26)))),
    build(Array.from({ length: 200 }, () => word(random, random(1, 9), 2))),
    build(Array.from({ length: 200 }, () => word(random, random(1, 30), 2))),
    build(Array.from({ length: 200 }, (_, i) => "a".repeat(Math.floor(i / 14)) + "b" + "a".repeat(i % 14))),
    build(Array.from({ length: 200 }, () => word(random, 30, 26))),
  ]
}
