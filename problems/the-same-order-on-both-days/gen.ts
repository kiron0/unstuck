function shuffled(random: Random, n: number, reach = n) {
  const row = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(Math.max(0, i - reach), i)
    ;[row[i], row[j]] = [row[j], row[i]]
  }
  return row
}

function build(first: number[], second: number[]) {
  return [first.length, first.join(" "), second.join(" ")].join("\n")
}

function small(random: Random) {
  const n = random(1, 9)
  return build(shuffled(random, n), shuffled(random, n, [1, 2, n][random(0, 2)]))
}

function large(random: Random) {
  return build(shuffled(random, 200000), shuffled(random, 200000))
}

function edges(random: Random) {
  const n = 200000
  const row = shuffled(random, n)
  const plain = Array.from({ length: n }, (_, i) => i + 1)
  const back = [...plain].reverse()
  return [
    "1\n1\n1",
    "2\n1 2\n1 2",
    "3\n3 1 2\n3 1 2",
    "3\n3 1 2\n2 1 3",
    build(row, row),
    build(row, [...row].reverse()),
    build(plain, plain),
    build(plain, back),
    build(plain, shuffled(random, n, 3)),
    build(row, [...row.slice(n / 2), ...row.slice(0, n / 2)]),
    build(plain, [n, ...plain.slice(0, n - 1)]),
    build(shuffled(random, 180), shuffled(random, 180)),
  ]
}
