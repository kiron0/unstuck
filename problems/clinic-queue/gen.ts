function build(random: Random, n: number, top: number) {
  const lines = [String(n)]
  for (let i = 0; i < n; i++) lines.push(`${random(1, top)} ${random(1, top)}`)
  return lines.join("\n")
}

function small(random: Random) {
  return build(random, random(1, 6), 12)
}

function large(random: Random) {
  return build(random, 200000, 100)
}

function edges() {
  const list = (patient: (i: number) => string) => `200000\n${Array.from({ length: 200000 }, (_, i) => patient(i)).join("\n")}`
  return ["1\n1 1", "2\n1 3\n10 20", list(() => "100 100"), list(() => "1 1"), list((i) => (i % 2 ? "1 100" : "100 1")), list((i) => `${(i % 100) + 1} ${(i % 100) + 1}`)]
}
