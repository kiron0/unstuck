function build(lists: number[][]) {
  return `${lists.length}\n${lists.map((list) => [list.length, ...list].join(" ")).join("\n")}`
}

function pick(random: Random, count: number, top: number) {
  const masks = Array.from({ length: top }, (_, i) => i + 1)
  for (let i = 0; i < count; i++) {
    const other = random(i, top - 1)
    const mask = masks[i]
    masks[i] = masks[other]
    masks[other] = mask
  }
  return masks.slice(0, count)
}

function small(random: Random) {
  const n = random(1, 6)
  const top = random(1, 9)
  return build(Array.from({ length: n }, () => pick(random, random(1, Math.min(top, 6)), top)))
}

function large(random: Random) {
  return build(Array.from({ length: 10 }, () => pick(random, random(20, 40), 40)))
}

function edges(random: Random) {
  const all = Array.from({ length: 40 }, (_, i) => i + 1)
  const ten = all.slice(0, 10)
  return [
    "1\n1 40",
    "1\n2 1 2",
    "2\n1 7\n1 7",
    "3\n2 1 2\n2 1 2\n2 1 2",
    build(ten.map(() => all)),
    build(ten.map(() => ten)),
    build(ten.map(() => ten.slice(1))),
    build(ten.map((mask) => [mask])),
    build(ten.map((mask) => [mask, mask + 1])),
    build(ten.map((mask) => all.slice(4 * mask - 4, 4 * mask))),
    build(ten.map((mask) => all.slice(0, mask))),
    build(ten.map(() => pick(random, random(1, 3), 12))),
  ]
}
