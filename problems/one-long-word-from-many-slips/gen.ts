function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function build(slips: string[]) {
  return [slips.length, ...slips].join("\n")
}

function parts(random: Random, text: string, longest: number) {
  const slips: string[] = []
  let end = 0
  while (end < text.length) {
    const start = Math.max(0, end - random(0, longest))
    const next = Math.min(text.length, Math.max(end + 1, start + random(1, longest)))
    slips.push(text.slice(start, next))
    end = next
  }
  return slips
}

function small(random: Random) {
  const kinds = random(1, 3)
  if (random(0, 1)) return build(parts(random, letters(random, random(1, 20), kinds), random(1, 8)))
  return build(Array.from({ length: random(1, 7) }, () => letters(random, random(1, 6), kinds)))
}

function large(random: Random) {
  return build(parts(random, letters(random, 120000, 26), 40))
}

function edges(random: Random) {
  const a = (length: number) => "a".repeat(length)
  return [
    "1\nq",
    "2\na\naa",
    "2\naa\na",
    "3\nab\nba\nab",
    "2\nabab\nababab",
    build([a(150000), a(150000)]),
    build([a(149999), `${a(150000)}b`]),
    build([`${a(149999)}b`, a(150000)]),
    build(Array.from({ length: 100000 }, () => "a")),
    build(Array.from({ length: 100000 }, (_, i) => (i % 2 ? "ab" : "ba"))),
    build(Array.from({ length: 100000 }, () => letters(random, 3, 2))),
    build([letters(random, 200000, 26), ...Array.from({ length: 99999 }, () => "z")]),
    build(["ab".repeat(70000), `${"ab".repeat(70000)}c`]),
    build(parts(random, letters(random, 1200, 2), 15)),
  ]
}
