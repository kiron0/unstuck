function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function pieces(random: Random, count: number, kinds: number, dots: number, stars: number) {
  return Array.from({ length: count }, () => (random(1, 100) <= dots ? "." : word(random, 1, kinds)) + (random(1, 100) <= stars ? "*" : ""))
}

function follow(random: Random, parts: string[], kinds: number, most: number) {
  return parts.map((part) => Array.from({ length: part.length === 2 ? random(0, most) : 1 }, () => (part[0] === "." ? word(random, 1, kinds) : part[0])).join("")).join("") || "a"
}

function build(rule: string, trains: string[]) {
  return [rule, trains.length, ...trains].join("\n")
}

function small(random: Random) {
  const kinds = random(1, 3)
  const parts = pieces(random, random(1, 7), kinds, random(0, 50), random(0, 100))
  const trains = Array.from({ length: random(1, 6) }, () => (random(0, 1) ? follow(random, parts, kinds, 2) : word(random, random(1, 7), kinds)).slice(0, 12))
  return build(parts.join(""), trains)
}

function large(random: Random) {
  const parts = pieces(random, 500, 2, 20, 100)
  return build(parts.join(""), Array.from({ length: 10 }, () => word(random, 1000, 2)))
}

function edges(random: Random) {
  const parts = pieces(random, 600, 3, 10, 60)
  return [
    build("a*", ["a", "aa", "b", "ab"]),
    build(".", ["z", "zz"]),
    build("a*b*c*", ["c", "b", "ac", "ca", "abc"]),
    build("a*".repeat(500), ["a".repeat(10000)]),
    build(".*".repeat(499) + "ab", ["a".repeat(10000)]),
    build(word(random, 1000, 26), [word(random, 10000, 26)]),
    build("a".repeat(1000), ["a".repeat(1000), "a".repeat(999), "a".repeat(1001)]),
    build(parts.join(""), Array.from({ length: 8 }, () => follow(random, parts, 3, 2).slice(0, 1250))),
    build("x*.y*", Array.from({ length: 1000 }, () => word(random, 10, 1).replace("a", "x"))),
  ]
}
