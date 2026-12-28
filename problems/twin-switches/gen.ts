function build(random: Random, n: number, k: number, top: number) {
  return `${n} ${k}\n${Array.from({ length: n }, () => random(0, top)).join(" ")}`
}

function small(random: Random) {
  const n = random(2, 9)
  return build(random, n, random(1, n - 1), [7, 31, 1048575][random(0, 2)])
}

function large(random: Random) {
  return build(random, 50000, 20000, 1048575)
}
