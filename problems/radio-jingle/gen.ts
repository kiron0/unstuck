function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function small(random: Random) {
  const kinds = random(1, 3)
  const kind = random(0, 3)
  if (kind === 0) return letters(random, random(1, 14), kinds)
  const part = letters(random, random(1, 4), kinds)
  if (kind === 1) return part.repeat(random(1, 6)) + part.slice(0, random(0, part.length))
  if (kind === 2) return part + letters(random, random(0, 6), kinds) + part
  const middle = part + letters(random, random(0, 2), kinds) + part
  return middle + letters(random, random(0, 2), kinds) + middle
}

function large() {
  return "ab".repeat(75000) + "a" + "ab".repeat(74999) + "a"
}

function edges(random: Random) {
  let nested = "a"
  while (nested.length * 2 + 1 <= 300000) nested += String.fromCharCode(97 + (Math.floor(Math.log2(nested.length + 1)) % 26)) + nested
  let [one, other] = ["a", "ab"]
  while (other.length + one.length <= 300000) [one, other] = [other, other + one]
  return [
    "a",
    "ab",
    "aa",
    "aaa",
    "abab",
    "a".repeat(300000),
    "a".repeat(299999) + "b",
    "a".repeat(149999) + "bb" + "a".repeat(149999),
    nested,
    other,
    letters(random, 300000, 26),
    letters(random, 1000, 2),
    "abc".repeat(400),
  ]
}
