function build(n: number, m: number, k: number, tree: (i: number, j: number) => boolean) {
  const rows = Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => (tree(i, j) ? "#" : ".")).join(""))
  return `${n} ${m} ${k}\n${rows.join("\n")}`
}

function small(random: Random) {
  const rare = random(1, 12)
  return build(random(1, 7), random(1, 7), random(1, 4), () => random(1, rare) === 1)
}

function large(random: Random) {
  return build(1500, 1500, 3, () => random(1, 200) === 1)
}

function edges(random: Random) {
  return [
    "1 1 1\n.",
    "1 1 1\n#",
    "1 1 2\n.",
    "2 2 2\n#.\n..",
    "2 2 2\n..\n.#",
    "3 3 2\n...\n.#.\n...",
    build(1, 1500, 1, () => false),
    build(1500, 1, 1, (i) => i % 2 === 0),
    build(1500, 1500, 1, () => false),
    build(1500, 1500, 1500, () => false),
    build(1500, 1499, 1500, () => false),
    build(1500, 1500, 1, () => true),
    build(1500, 1500, 2, (i, j) => (i + j) % 40 === 0),
    build(50, 60, 3, () => random(1, 40) === 1),
  ]
}
