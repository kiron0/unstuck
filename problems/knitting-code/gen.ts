function build(random: Random, depth: number, parts: number, letters: string, most: number): string {
  let code = ""
  for (let i = random(1, parts); i > 0; i--) {
    if (depth > 0 && random(0, 2) > 0) code += `${random(1, most)}(${build(random, depth - 1, parts, letters, most)})`
    else code += letters[random(0, letters.length - 1)]
  }
  return code
}

function small(random: Random) {
  return build(random, random(0, 3), 3, ["ab", "abcz", "pqr"][random(0, 2)], [3, 12, 1000][random(0, 2)])
}

function large(random: Random) {
  let code = ""
  while (code.length < 99900) code += `${random(1, 999)}(${build(random, 2, 4, "abcdefghijklmnopqrstuvwxyz", 30)})`.slice(0, 1000).replace(/^.*$/, (part) => (part.length < 1000 ? part : "a"))
  return code.length > 100000 ? "a" : code
}

function edges() {
  const nest = (depth: number, times: string, inner: string) => `${times}(`.repeat(depth) + inner + ")".repeat(depth)
  return [
    "a",
    "z",
    "ba",
    "12(a)",
    "1(a)",
    "1000(a)999(b)b",
    "10(ab)b10(a)",
    nest(5, "1000", "k"),
    nest(4, "1000", "ab") + "b",
    nest(49, "2", "p") + "q",
    nest(33333, "1", "m"),
    nest(24999, "1", "xy").replace("xy", "x2(y)"),
    "z".repeat(99999) + "a",
    "2(a)".repeat(25000),
    "abcdefghijklmnopqrstuvwxyz".repeat(3846),
    `1000(${"1000(a)".repeat(14000)})`,
  ]
}
