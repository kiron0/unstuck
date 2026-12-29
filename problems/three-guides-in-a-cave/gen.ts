function build(random: Random, n: number, share: (size: number) => number) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const first: number[] = []
  const open = [[0, n]]
  while (open.length) {
    const [from, size] = open.pop()!
    if (!size) continue
    const left = share(size - 1)
    first.push(names[from + left])
    open.push([from + left + 1, size - 1 - left], [from, left])
  }
  return `${n}\n${first.join(" ")}\n${names.join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 9), (rest) => random(0, rest))
}

function large(random: Random) {
  return build(random, 100000, (rest) => random(0, rest))
}

function edges(random: Random) {
  const n = 100000
  return [
    "1\n1\n1",
    "3\n2 1 3\n1 2 3",
    build(random, n, (rest) => rest),
    build(random, n, () => 0),
    build(random, n, (rest) => (rest % 2 ? 0 : rest)),
    build(random, n, (rest) => rest >> 1),
    build(random, n, (rest) => Math.min(rest, 1)),
    build(random, 2000, (rest) => random(0, rest)),
    build(random, 2000, (rest) => Math.min(rest, random(0, 9))),
    build(random, 1023, (rest) => rest >> 1),
  ]
}
