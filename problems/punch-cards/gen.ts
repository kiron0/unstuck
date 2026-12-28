function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(0, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(2, 9), [3, 40, 1073741823][random(0, 2)])
}

function large(random: Random) {
  return build(random, 200000, 1073741823)
}
