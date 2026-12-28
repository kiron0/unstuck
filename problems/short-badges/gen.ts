function build(random: Random, n: number, longest: number, alphabet: string) {
  const names = new Set<string>()
  for (let tries = 0; tries < 3 * n && names.size < n; tries++) {
    names.add(Array.from({ length: random(1, longest) }, () => alphabet[random(0, alphabet.length - 1)]).join(""))
  }
  return `${names.size}\n${[...names].join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 9), random(1, 6), ["ab", "abc", "klmnop"][random(0, 2)])
}

function large(random: Random) {
  return build(random, 60000, 9, "abcdef")
}

function edges(random: Random) {
  const list = (names: string[]) => `${names.length}\n${names.join("\n")}`
  const numbered = (n: number, width: number) => Array.from({ length: n }, (_, i) => [...String(i).padStart(width, "0")].map((digit) => "abcdefghij"[Number(digit)]).join(""))
  return [
    "1\na",
    `1\n${"z".repeat(300000)}`,
    "2\na\nb",
    "2\nann\nanna",
    list(Array.from({ length: 773 }, (_, i) => "a".repeat(i + 1))),
    list(Array.from({ length: 773 }, (_, i) => "a".repeat(773 - i))),
    list([`${"q".repeat(149999)}a`, `${"q".repeat(149999)}b`]),
    list([..."abcdefghijklmnopqrstuvwxyz"]),
    list(numbered(60000, 5)),
    list(numbered(3000, 4).map((name) => "x".repeat(90) + name)),
    build(random, 40000, 7, "az"),
  ]
}
