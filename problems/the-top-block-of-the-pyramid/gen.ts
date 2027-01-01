function build(n: number, block: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => block(i)).join(" ")}`
}

function small(random: Random) {
  const most = [1, 10, 1000000000][random(0, 2)]
  return build(random(1, [8, 20, 70][random(0, 2)]), () => random(0, most))
}

function large(random: Random) {
  return build(random(400000, 500000), () => random(0, 1000000000))
}

function edges(random: Random) {
  const top = 1000000000
  const any = () => random(0, top)
  return [
    "1\n0",
    "1\n1000000000",
    "2\n7 7",
    build(500000, () => top),
    build(500000, any),
    build(499999, any),
    build(262144, any),
    build(262145, any),
    build(262143, any),
    build(393217, any),
    build(2048, any),
    build(2049, any),
    build(3000, any),
  ]
}
