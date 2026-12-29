function build(k: number, recipes: string[]) {
  return `${recipes.length} ${k}\n${recipes.join("\n")}`
}

function scatter(random: Random, n: number, k: number, chance: number) {
  return build(k, Array.from({ length: n }, () => Array.from({ length: k }, () => (random(1, 100) <= chance ? "1" : "0")).join("")))
}

function small(random: Random) {
  return scatter(random, random(1, 9), random(1, 6), random(5, 70))
}

function large(random: Random) {
  return scatter(random, 200000, 20, 25)
}

function edges(random: Random) {
  return [
    "1 1\n0",
    "1 1\n1",
    "2 1\n0\n0",
    "2 1\n0\n1",
    "2 1\n1\n1",
    build(20, Array(200000).fill("0".repeat(20))),
    build(20, Array(200000).fill("1".repeat(20))),
    build(1, Array.from({ length: 200000 }, (_, i) => String(i % 2))),
    build(20, Array.from({ length: 200000 }, (_, i) => "0".repeat(i % 20) + "1" + "0".repeat(19 - (i % 20)))),
    scatter(random, 200000, 20, 50),
    scatter(random, 1000, 20, 20),
  ]
}
