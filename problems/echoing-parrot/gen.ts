function small(random: Random) {
  const phrase = Array.from({ length: random(1, 7) }, () => "ab"[random(0, 1)]).join("")
  const end = Array.from({ length: random(0, 3) }, () => "ab"[random(0, 1)]).join("")
  return phrase.repeat(3).slice(0, random(1, 16)) + end
}

function large(random: Random) {
  return "a".repeat(random(249000, 249990)) + "b" + "a".repeat(250000)
}

function edges() {
  let [one, two] = ["a", "ab"]
  while (two.length < 500000) [one, two] = [two, two + one]
  return ["a", "aa", "ab", "aaab", "abaababa", "a".repeat(500000), `${"a".repeat(499999)}b`, `b${"a".repeat(499999)}`, "ab".repeat(250000), two.slice(0, 500000)]
}
