function farm(random: Random, n: number, k: number, most: number) {
  return `${n} ${k}\n${Array.from({ length: n }, () => random(0, most)).join(" ")}`
}

function small(random: Random) {
  return farm(random, random(1, 10), random(1, 8), random(1, 12))
}

function large(random: Random) {
  return farm(random, 200000, 1000, 1000000000)
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1\n0",
    "1 1000000000\n1000000000",
    "1 1000000000\n999999999",
    farm(random, n, 1, 1000000000),
    farm(random, n, 1000000000, 0),
    farm(random, n, 1000000000, 1000000000),
    farm(random, n, 2, 1),
    `${n} 200000\n${Array.from({ length: n }, () => 1).join(" ")}`,
    farm(random, 3000, 50, 1000),
  ]
}
