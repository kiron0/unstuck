function row(random: Random, n: number, most: number) {
  return `${n}\n${Array.from({ length: n }, () => random(1, most)).join(" ")}`
}

function small(random: Random) {
  return row(random, random(1, 10), random(1, 20))
}

function large(random: Random) {
  return row(random, 500, 1000000)
}

function edges(random: Random) {
  const n = 500
  const rows = Array.from({ length: n }, (_, i) => i + 1)
  return [
    "1\n1000000",
    `${n}\n${rows.map(() => 1000000).join(" ")}`,
    `${n}\n${rows.join(" ")}`,
    `${n}\n${[...rows].reverse().join(" ")}`,
    `${n}\n${rows.map((i) => (i === n ? 1000000 : 1)).join(" ")}`,
    `${n}\n${rows.map((i) => (i % 3 ? 1 : 1000)).join(" ")}`,
    row(random, 499, 10),
    row(random, 14, 1000000),
    row(random, 13, 3),
  ]
}
