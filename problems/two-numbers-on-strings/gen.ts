function build(random: Random, one: number[], other: number[]) {
  const n = one.length + other.length
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const lines = Array<string>(n)
  ;[...one, ...other].forEach((digit, i) => {
    const last = i === one.length - 1 || i === n - 1
    lines[names[i] - 1] = `${digit} ${last ? 0 : names[i + 1]}`
  })
  return [`${n} ${names[0]} ${names[one.length]}`, ...lines].join("\n")
}

function digits(random: Random, length: number, low = 0) {
  if (length === 1) return [random(0, 9)]
  return Array.from({ length }, (_, i) => random(i === length - 1 ? Math.max(1, low) : low, 9))
}

function small(random: Random) {
  const low = random(0, 1) * 7
  return build(random, digits(random, random(1, 6), low), digits(random, random(1, 6), low))
}

function large(random: Random) {
  return build(random, digits(random, 100000), digits(random, 100000))
}

function edges(random: Random) {
  const nines = (length: number) => Array<number>(length).fill(9)
  return [
    "2 1 2\n0 0\n0 0",
    "2 2 1\n9 0\n9 0",
    build(random, nines(199999), [1]),
    build(random, [1], nines(199999)),
    build(random, nines(100000), nines(100000)),
    build(random, digits(random, 199999), [0]),
    build(random, digits(random, 1500), digits(random, 1400)),
    build(random, nines(1200), digits(random, 700)),
  ]
}
