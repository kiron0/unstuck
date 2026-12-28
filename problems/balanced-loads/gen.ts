function build(random: Random, n: number, k: number, reach: number) {
  const tilts = Array.from({ length: n }, () => random(-reach, reach))
  return `${n} ${k}\n${tilts.join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 7), random(1, 6), 12)
}

function large(random: Random) {
  return build(random, 200000, 99991, 1000000000)
}

function edges() {
  const all = (tilt: number, k: number) => `200000 ${k}\n${Array(200000).fill(tilt).join(" ")}`
  const mixed = Array.from({ length: 200000 }, (_, i) => (i % 2 ? 999999999 : -999999999))
  return ["1 1\n0", "2 5\n-3 -2", "3 4\n2 2 -2", all(0, 1000000000), all(-1000000000, 1000000000), all(1, 1), `200000 7\n${mixed.join(" ")}`]
}
