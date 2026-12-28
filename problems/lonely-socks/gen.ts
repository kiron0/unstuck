function build(random: Random, n: number, q: number, colours: number) {
  const socks = Array.from({ length: n }, () => random(1, colours))
  const questions = Array.from({ length: q }, () => {
    const [a, b] = [random(1, n), random(1, n)]
    return `${Math.min(a, b)} ${Math.max(a, b)}`
  })
  return `${n} ${q}\n${socks.join(" ")}\n${questions.join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 14), random(1, 6), random(1, 6))
}

function large(random: Random) {
  return build(random, 100000, 100000, 30000)
}

function edges() {
  const list = (colour: (i: number) => number, part: (i: number) => string) =>
    `100000 100000\n${Array.from({ length: 100000 }, (_, i) => colour(i)).join(" ")}\n${Array.from({ length: 100000 }, (_, i) => part(i + 1)).join("\n")}`
  return [
    "1 1\n1000000000\n1 1",
    "3 3\n1 1 1\n1 3\n2 3\n3 3",
    list(() => 1000000000, (i) => `1 ${i}`),
    list((i) => i + 1, () => "1 100000"),
    list((i) => (i >> 1) + 1, (i) => `${i} 100000`),
    list((i) => (i % 50000) + 1, (i) => `${Math.min(i, 100001 - i)} ${Math.max(i, 100001 - i)}`),
    list((i) => (i % 3) + 1, (i) => `${i} ${Math.min(100000, i + 2)}`),
  ]
}
