function song(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function small(random: Random) {
  return song(random, random(1, 14), random(1, 5))
}

function large(random: Random) {
  const part = song(random, 40000, 26)
  return song(random, 7000, 26) + part + song(random, 9000, 3) + part + song(random, 4000, 26)
}

function edges(random: Random) {
  let [one, two] = ["a", "ab"]
  while (two.length < 100000) [one, two] = [two, two + one]
  return [
    "a",
    "ab",
    "aa",
    "abcdefghijklmnopqrstuvwxyz",
    "xyababxy",
    "a".repeat(100000),
    "ab".repeat(50000),
    "a".repeat(99999) + "b",
    two.slice(0, 100000),
    song(random, 100000, 2),
    song(random, 100000, 26),
    song(random, 700, 1) + "b" + song(random, 700, 2),
  ]
}
