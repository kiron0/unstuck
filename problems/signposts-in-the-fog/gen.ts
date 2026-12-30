function build(arms: number[]) {
  return `${arms.length}\n${arms.join(" ")}`
}

function mix(random: Random, arms: number[]) {
  const names = arms.map((_, i) => i)
  for (let i = names.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const mixed: number[] = []
  arms.forEach((arm, i) => (mixed[names[i]] = names[arm - 1] + 1))
  return mixed
}

function small(random: Random) {
  const n = random(1, 12)
  const ring = random(1, n)
  const kinds = [() => random(1, n), (i: number) => (i < ring ? ((i + 1) % ring) + 1 : random(Math.max(1, i - 2), i))]
  const kind = kinds[random(0, 1)]
  return build(mix(random, Array.from({ length: n }, (_, i) => kind(i))))
}

function large(random: Random) {
  return build(Array.from({ length: 200000 }, () => random(1, 200000)))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([1]),
    build([2, 1]),
    build(Array.from({ length: n }, (_, i) => i + 1)),
    build(Array.from({ length: n }, (_, i) => ((i + 1) % n) + 1)),
    build(Array.from({ length: n }, (_, i) => Math.min(n, i + 2))),
    build(Array.from({ length: n }, (_, i) => Math.max(1, i))),
    build(mix(random, Array.from({ length: n }, (_, i) => (i < 100000 ? ((i + 1) % 100000) + 1 : i)))),
  ]
}
