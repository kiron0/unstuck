function build(random: Random, n: number, pick: (i: number) => number, detour: (i: number) => boolean) {
  const names = Array.from({ length: n - 1 }, (_, i) => i + 2)
  for (let i = names.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  names.unshift(1)
  const links = Array.from({ length: n }, () => [0, 0])
  for (let i = 1; i < n; i++) {
    let place = Math.max(0, pick(i))
    let side = Number(detour(i))
    while (links[place][side]) {
      if (!links[place][1 - side]) side = 1 - side
      else place++
    }
    links[place][side] = i + 1
  }
  const lines: string[] = []
  links.forEach(([next, side], i) => {
    lines[names[i] - 1] = `${next && names[next - 1]} ${side && names[side - 1]}`
  })
  return `${n}\n${lines.join("\n")}`
}

function small(random: Random) {
  const share = random(1, 9)
  return build(random, random(1, 10), (i) => random(0, i - 1), () => random(1, 10) <= share)
}

function large(random: Random) {
  return build(random, 200000, (i) => i - random(1, 3), () => random(1, 10) <= 4)
}

function edges(random: Random) {
  const n = 200000
  return [
    "1\n0 0",
    "2\n0 2\n0 0",
    build(random, n, (i) => i - 1, () => false),
    build(random, n, (i) => i - 1, () => true),
    build(random, n, (i) => i - 1, (i) => i % 2 === 0),
    build(random, n, (i) => i >> 1, (i) => i % 2 === 0),
    build(random, n, (i) => (i <= n / 2 ? i - 1 : i - n / 2), (i) => i > n / 2),
    build(random, 3000, (i) => i - 1, (i) => i % 3 === 0),
    build(random, 3000, (i) => random(Math.max(0, i - 5), i - 1), () => random(0, 1) === 1),
    build(random, 3000, (i) => i >> 1, (i) => i % 2 === 1),
  ]
}
