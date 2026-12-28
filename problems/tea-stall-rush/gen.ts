function build(random: Random, n: number, minutes: number) {
  const lines = [`${n} ${minutes}`]
  for (let i = 0; i < n; i++) {
    const a = random(1, minutes)
    const b = random(1, minutes)
    lines.push(`${Math.min(a, b)} ${Math.max(a, b)}`)
  }
  return lines.join("\n")
}

function small(random: Random) {
  return build(random, random(1, 6), random(1, 8))
}

function large(random: Random) {
  return build(random, 200000, 1000000)
}

function edges() {
  const list = (visit: (i: number) => string) => `200000 1000000\n${Array.from({ length: 200000 }, (_, i) => visit(i)).join("\n")}`
  return ["1 1\n1 1", "1 1000000\n1000000 1000000", "2 2\n1 1\n2 2", "2 3\n1 2\n2 3", list(() => "1 1000000"), list(() => "1000000 1000000"), list((i) => `${i + 1} ${i + 1}`), list((i) => `${i + 1} ${1000000 - i}`)]
}
