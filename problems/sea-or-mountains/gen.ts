function build(random: Random, n: number, sea: number) {
  return Array.from({ length: n }, () => (random(1, 100) <= sea ? "S" : "M")).join("")
}

function small(random: Random) {
  return build(random, random(1, 8), random(30, 70))
}

function large(random: Random) {
  return build(random, 200000, 50)
}

function edges(random: Random) {
  const half = 100000
  return [
    "S",
    "M",
    "MS",
    "M".repeat(2 * half),
    "SM".repeat(half),
    "S".repeat(half) + "M".repeat(half),
    "S".repeat(half - 1) + "M".repeat(half + 1),
    "S".repeat(66666) + "M".repeat(133334),
    "S".repeat(66667) + "M".repeat(133333),
    build(random, 2000, 50),
    build(random, 1999, 48),
    "S".repeat(667) + "M".repeat(1333),
    "S".repeat(666) + "M".repeat(1334),
  ]
}
