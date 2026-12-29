function text(random: Random, length: number, letters: string) {
  return Array.from({ length }, () => letters[random(0, letters.length - 1)]).join("")
}

function build(pattern: string, names: string[]) {
  return `${pattern}\n${names.length}\n${names.join("\n")}`
}

function near(random: Random, pattern: string, letters: string, most: number) {
  const name = [...pattern].map((sign) => (sign === "*" ? text(random, random(0, most), letters) : sign === "?" ? text(random, 1, letters) : sign))
  if (random(0, 3) === 0) name[random(0, name.length - 1)] = text(random, 1, letters)
  return name.join("") || "a"
}

function small(random: Random) {
  const pattern = text(random, random(1, 6), ["ab*?", "aab*", "abc?**"][random(0, 2)])
  const names = Array.from({ length: random(1, 6) }, () =>
    random(0, 1) ? near(random, pattern, "ab", 3) : text(random, random(1, 7), "ab"),
  )
  return build(pattern, names)
}

function large(random: Random) {
  return build(text(random, 1000, "ab*?*"), [text(random, 5000, "ab")])
}

function edges(random: Random) {
  const same = "a".repeat(5000)
  const some = "ab*ba?*a*b"
  return [
    "*\n2\na\nzz",
    "?\n2\na\nab",
    "**a**\n3\na\nbab\nb",
    build("*a".repeat(499) + "*b", [same]),
    build("*a".repeat(500), [same]),
    build("*".repeat(1000), Array.from({ length: 1000 }, () => "abcde")),
    build("?".repeat(1000), ["a".repeat(1000), "b".repeat(999), "c".repeat(1001)]),
    build(text(random, 300, "ab?") + "*", Array.from({ length: 16 }, () => text(random, 300, "ab"))),
    build(some, Array.from({ length: 200 }, () => near(random, some, "ab", 5))),
    build("a*b*a?b", Array.from({ length: 400 }, () => text(random, random(4, 12), "ab"))),
  ]
}
