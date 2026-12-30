function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function shop(random: Random, n: number, q: number, items: string[], step: number, dearest: number) {
  let day = 0
  const pick = () => items[random(0, items.length - 1)]
  const changes = Array.from({ length: n }, () => `${pick()} ${random(0, dearest)} ${(day += random(1, step))}`)
  const questions = Array.from({ length: q }, () => `${random(1, 20) === 1 ? "nothing" : pick()} ${random(1, day + 2)}`)
  return [`${n} ${q}`, ...changes, ...questions].join("\n")
}

function small(random: Random) {
  const items = Array.from({ length: random(1, 3) }, () => word(random, random(1, 2), 3))
  return shop(random, random(1, 8), random(1, 6), items, random(1, 4), 3)
}

function large(random: Random) {
  return shop(random, 100000, 100000, Array.from({ length: 300 }, () => word(random, 10, 26)), 9000, 1000000)
}

function edges(random: Random) {
  const n = 100000
  const many = Array.from({ length: n }, () => word(random, 10, 26))
  return [
    "1 1\na 0 1\na 1",
    "1 1\na 5 1000000000\na 999999999",
    "2 3\nvalueof 7 3\nconcat 0 5\nvalueof 3\nconcat 9\nat 9",
    shop(random, n, n, ["tea"], 1, 1000000),
    shop(random, n, n, ["tea"], 9999, 0),
    shop(random, n, n, many, 9999, 1000000),
    shop(random, n, n, ["aaaaaaaaaa", "aaaaaaaaab"], 5, 9),
    shop(random, 2000, 2000, ["a", "b", "ab", "ba"], 3, 5),
  ]
}
