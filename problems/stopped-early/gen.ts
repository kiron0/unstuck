function build(random: Random, k: number, hikers: number[], huts: number, mix = true) {
  const list = [...new Set(hikers)].flatMap((hiker, i) => Array<number>(i ? k : huts).fill(hiker))
  for (let i = list.length - 1; mix && i > 0; i--) {
    const j = random(0, i)
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return `${list.length} ${k}\n${list.join(" ")}`
}

function some(random: Random, count: number, most: number) {
  return Array.from({ length: count }, () => random(1, most))
}

function small(random: Random) {
  const k = random(2, 6)
  return build(random, k, some(random, random(1, 6), [6, 40, 1000000000][random(0, 2)]), random(1, k - 1))
}

function large(random: Random) {
  return build(random, 3, some(random, 99990, 1000000000), 2)
}

function edges(random: Random) {
  const top = 1000000000
  const row = Array.from({ length: 14999 }, (_, i) => i + 1)
  return [
    "1 2\n1",
    "1 20\n1000000000",
    `19 20\n${Array(19).fill(536870912).join(" ")}`,
    build(random, 2, some(random, 149990, top), 1),
    build(random, 20, [top, ...row], 19),
    build(random, 20, [1, ...row.map((hiker) => top - hiker)], 10, false),
    build(random, 4, some(random, 1200, top), 2),
    build(random, 6, some(random, 800, 5000), 3),
    build(random, 20, some(random, 250, top), 15),
  ]
}
