function list(length: number, item: (i: number) => number) {
  return Array.from({ length }, (_, i) => item(i))
}

function build(random: Random, n: number, q: number, kinds: number, parent: (group: number) => number, paints = 50, top = n) {
  const lines = [`${n} ${q}`, list(n, () => random(1, kinds)).join(" "), list(n - 1, (i) => parent(i + 2)).join(" ")]
  for (let i = 1; i <= q; i++) {
    const group = random(1, random(0, 1) ? top : n)
    lines.push(i < q && random(1, 100) <= paints ? `1 ${group} ${random(1, kinds)}` : `2 ${group}`)
  }
  return lines.join("\n")
}

function small(random: Random) {
  const reach = random(1, 9)
  return build(random, random(2, 10), random(1, 12), random(2, 30), (group) => random(Math.max(1, group - reach), group - 1))
}

function large(random: Random) {
  return build(random, 100000, 100000, 30, (group) => random(Math.max(1, group - 5), group - 1))
}

function edges(random: Random) {
  const n = 100000
  return [
    "2 1\n1 1\n1\n2 1",
    "2 1\n1 30\n1\n2 1",
    "3 2\n1 2 3\n1 2\n1 1 5\n2 2",
    "3 3\n30 30 30\n1 1\n1 3 1\n2 1\n2 3",
    `30 1\n${list(30, (i) => i + 1).join(" ")}\n${list(29, () => 1).join(" ")}\n2 1`,
    build(random, n, n, 30, (group) => group - 1),
    build(random, n, n, 30, (group) => group - 1, 50, 50),
    build(random, n, n, 30, () => 1),
    build(random, n, n, 30, (group) => group >> 1),
    build(random, n, n, 30, (group) => group >> 1, 50, 100),
    build(random, n, n, 30, (group) => random(1, group - 1), 90, 1000),
    build(random, n, n, 1, (group) => random(1, group - 1)),
    build(random, 1500, 2000, 30, (group) => random(Math.max(1, group - 4), group - 1), 30),
  ]
}
