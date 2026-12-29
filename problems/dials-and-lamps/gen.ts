function build(machines: number[][]) {
  return `${machines.length}\n${machines.map((machine) => machine.join(" ")).join("\n")}`
}

function small(random: Random) {
  const most = [4, 50, 1000000000][random(0, 2)]
  return build(Array.from({ length: random(1, 5) }, () => [random(1, most), random(1, most), random(1, 40)]))
}

function large(random: Random) {
  return build(Array.from({ length: 100000 }, () => [random(500000000, 1000000000), random(500000000, 1000000000), random(500000000, 1000000000)]))
}

function edges(random: Random) {
  const M = 1000000000
  return [
    "1\n1 1 1",
    `1\n1 ${M} ${M}`,
    `1\n${M} 1 ${M}`,
    `1\n${M} ${M} 1`,
    `1\n${M} ${M} ${M}`,
    "3\n2 2 29\n2 2 30\n2 2 31",
    "2\n5 500000003 2\n5 2 500000003",
    "2\n7 500000003 1000\n999999999 500000003 2",
    build(Array.from({ length: 100000 }, () => [2, 536870911, 536870911])),
    build(Array.from({ length: 200 }, () => [random(1, M), random(1, M), random(1, 200)])),
  ]
}
