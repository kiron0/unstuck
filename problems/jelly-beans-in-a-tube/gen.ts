function beans(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function nested(random: Random, depth: number, k: number) {
  const row = beans(random, depth, 26)
  return row + [...row].reverse().map((bean) => bean.repeat(k - 1)).join("")
}

function small(random: Random) {
  return `${random(2, 4)}\n${beans(random, random(1, 14), random(1, 3))}`
}

function large(random: Random) {
  return `2\n${beans(random, 200000, 3)}`
}

function edges(random: Random) {
  const n = 200000
  return [
    "2\na",
    "2\naa",
    `${n}\n${"a".repeat(n)}`,
    `${n}\n${"a".repeat(n - 1)}`,
    `100\n${"a".repeat(n - 1)}`,
    `2\n${nested(random, n / 2, 2)}`,
    `4\n${nested(random, n / 4, 4)}`,
    `2\n${"ab".repeat(n / 2)}`,
    `3\n${nested(random, 600, 3)}`,
    `3\n${beans(random, 2000, 2)}`,
  ]
}
