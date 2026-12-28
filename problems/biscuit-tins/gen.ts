function build(random: Random, t: number, k: number, step: number, low: number, top: number) {
  const amounts = Array.from({ length: k }, (_, i) => i * step + random(1, step))
  const tins = Array.from({ length: t }, () => random(low, top))
  return `${t} ${k}\n${amounts.join(" ")}\n${tins.join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 3), random(1, 3), random(1, 2), 1, 7)
}

function large(random: Random) {
  return build(random, 50000, 20, 40, 1, 50000)
}

function edges(random: Random) {
  const list = (length: number, first: number) => Array.from({ length }, (_, i) => first + i).join(" ")
  return [
    "1 1\n1\n1",
    "1 1\n50000\n1",
    "3 1\n1\n1 1 1",
    `50000 20\n${list(20, 1)}\n${Array(50000).fill(50000).join(" ")}`,
    `49999 20\n${list(20, 1)}\n${Array(49999).fill(49999).join(" ")}`,
    `50000 20\n${list(20, 49981)}\n${list(50000, 1)}`,
    build(random, 50000, 20, 2, 49000, 50000),
  ]
}
