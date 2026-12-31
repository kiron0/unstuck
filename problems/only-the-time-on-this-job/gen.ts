function build(random: Random, n: number, starts: number, gap: () => number, deeper: () => boolean) {
  const lines: string[] = []
  let time = random(0, 3)
  let open = 0
  let left = starts
  while (left > 0 || open > 0) {
    time += gap()
    if (left > 0 && (open === 0 || deeper())) {
      lines.push(`${time} ${random(1, n)}`)
      left--
      open++
    } else {
      lines.push(`${time} 0`)
      open--
    }
  }
  return [`${n} ${lines.length}`, ...lines].join("\n")
}

function small(random: Random) {
  return build(random, random(1, 6), random(1, 8), () => random(0, 5), () => random(0, 1) === 1)
}

function large(random: Random) {
  return build(random, 200000, 100000, () => random(0, 4900), () => random(0, 1) === 1)
}

function edges(random: Random) {
  return [
    "1 2\n0 1\n0 0",
    "1 2\n0 1\n1000000000 0",
    "3 2\n999999999 2\n1000000000 0",
    "1 4\n1 1\n2 1\n5 0\n9 0",
    build(random, 200000, 100000, () => 5000, () => true),
    build(random, 1, 100000, () => 4999, () => true),
    build(random, 2, 100000, () => random(0, 1), () => false),
    build(random, 200000, 100000, () => random(0, 100), () => random(1, 10) > 3),
    build(random, 200000, 1, () => 7, () => true),
    build(random, 20, 500, () => random(0, 1000), () => random(0, 1) === 1),
    build(random, 500, 500, () => random(0, 3), () => random(1, 5) > 1),
  ]
}
