function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => `${random(1, top)} ${random(1, top)}`).join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 9), random(2, 8))
}

function large(random: Random) {
  return build(random, 200000, 1000000)
}
