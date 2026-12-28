function build(random: Random, n: number, w: number, top: number) {
  return `${n} ${w}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(2, 10), random(1, 30), random(1, 25))
}

function large(random: Random) {
  return build(random, 200000, 1000000000, 1000000000)
}

function edges() {
  const all = (w: number, weight: number) => `200000 ${w}\n${Array(200000).fill(weight).join(" ")}`
  const rising = Array.from({ length: 200000 }, (_, i) => 5000 * (i + 1))
  return ["2 1\n1 1", "2 2\n1 1", "3 10\n9 10 1", all(1000000000, 1), all(1000000000, 1000000000), all(1000000000, 500000000), `200000 1000000000\n${rising.join(" ")}`]
}
