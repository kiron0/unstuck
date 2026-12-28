function build(random: Random, n: number, m: number, k: number, top: number) {
  const room = Array.from({ length: m }, () => random(1, top))
  const wishes = Array.from({ length: k }, () => `${random(1, n)} ${random(1, m)}`)
  return `${n} ${m} ${k}\n${room.join(" ")}\n${wishes.join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 6), random(1, 4), random(1, 10), random(1, 3))
}

function large(random: Random) {
  return build(random, 500, 400, 1100, 2)
}

function edges(random: Random) {
  const full = Array.from({ length: 5000 }, (_, i) => `${Math.floor(i / 10) + 1} ${(i % 10) + 1}`).join("\n")
  const chain = Array.from({ length: 499 }, (_, i) => `${i + 1} ${i + 1}\n${i + 1} ${i + 2}`)
  return [
    "1 1 1\n1\n1 1",
    "1 1 2\n1\n1 1\n1 1",
    `500 10 5000\n${Array(10).fill(1).join(" ")}\n${full}`,
    `500 10 5000\n${Array(10).fill(50).join(" ")}\n${full}`,
    `500 500 999\n${Array(500).fill(1).join(" ")}\n${chain.join("\n")}\n500 1`,
    `500 500 999\n${Array(500).fill(1).join(" ")}\n500 1\n${[...chain].reverse().join("\n")}`,
    build(random, 500, 500, 5000, 1),
    build(random, 500, 50, 5000, 10),
  ]
}
