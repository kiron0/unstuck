function build(random: Random, n: number, limit: number, heavy: number, joyful: number) {
  return `${n} ${limit}\n${Array.from({ length: n }, () => `${random(1, heavy)} ${random(1, joyful)}`).join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 7), random(1, 40), 20, 9)
}

function large(random: Random) {
  return build(random, 100, 1000000000, 50000000, 500)
}

function edges(random: Random) {
  const all = (limit: number, weight: number, joy: number) => `100 ${limit}\n${Array(100).fill(`${weight} ${joy}`).join("\n")}`
  return ["1 1\n1 500", "1 1\n2 1", all(1000000000, 1000000000, 500), all(1000000000, 1, 500), all(1, 1000000000, 1), all(99, 1, 500), build(random, 100, 1000000000, 1000000000, 500)]
}
