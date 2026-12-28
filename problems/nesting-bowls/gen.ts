function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => `${random(1, top)} ${random(1, top)}`).join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 9), random(2, 8))
}

function large(random: Random) {
  return build(random, 200000, 1000000)
}

function edges() {
  const list = (bowl: (i: number) => string) => `200000\n${Array.from({ length: 200000 }, (_, i) => bowl(i + 1)).join("\n")}`
  return ["1\n1 1", "2\n1 1\n1 1", "2\n2 5\n2 1", "2\n1 5\n2 5", list(() => "1000000000 1000000000"), list((i) => `${i} ${i}`), list((i) => `${200001 - i} ${200001 - i}`), list((i) => `7 ${i}`), list((i) => `${i} 7`), list((i) => `${i} ${200001 - i}`)]
}
