function build(parties: number[][]) {
  return [parties.length, ...parties.map((party) => party.join(" "))].join("\n")
}

function list(length: number, item: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  return build(list(random(1, 6), () => {
    const n = random(1, 7)
    return [n, random(0, n)]
  }))
}

function large(random: Random) {
  return build(list(100000, () => {
    const n = random(900000, 1000000)
    return [n, random(0, n)]
  }))
}

function edges(random: Random) {
  const q = 100000
  const top = 1000000
  return [
    "1\n1 0",
    "1\n1 1",
    "3\n2 0\n2 1\n2 2",
    `1\n${top} 0`,
    `3\n${top} ${top}\n${top} ${top - 1}\n${top} ${top - 2}`,
    build(list(36, (i) => [[1, 0], [1, 1], [8, i % 9], [7, i % 8], [6, i % 7]][i % 5])),
    build(list(q, (i) => [top - i, 0])),
    build(list(q, (i) => [i + 1, random(0, i + 1)])),
    build(list(q, (i) => [top, i])),
    build(list(q, () => [3, random(0, 3)])),
  ]
}
