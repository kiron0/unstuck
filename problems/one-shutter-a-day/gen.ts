function text(value: number, n: number) {
  return value.toString(2).padStart(n, "0")
}

function build(random: Random, n: number, q: number) {
  const lines = Array.from({ length: q }, () => {
    const value = random(0, 2 ** n - 1)
    return random(0, 1) ? `1 ${value}` : `2 ${text(value, n)}`
  })
  return `${n} ${q}\n${lines.join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 7), random(1, 8))
}

function large(random: Random) {
  return build(random, 30, 100000)
}

function edges(random: Random) {
  const n = 30
  const all = 2 ** n - 1
  return [
    "1 1\n1 0",
    "1 4\n1 0\n1 1\n2 0\n2 1",
    `4 32\n${Array.from({ length: 32 }, (_, i) => (i < 16 ? `1 ${i}` : `2 ${text(i - 16, 4)}`)).join("\n")}`,
    `${n} 6\n1 0\n1 ${all}\n1 ${2 ** 29}\n2 ${text(0, n)}\n2 ${text(all, n)}\n2 ${text(2 ** 29, n)}`,
    `${n} 60\n${Array.from({ length: 60 }, (_, i) => (i < 30 ? `1 ${2 ** i}` : `2 ${text(2 ** (i - 30), n)}`)).join("\n")}`,
    `${n} 100000\n${Array.from({ length: 100000 }, () => `2 ${text(all, n)}`).join("\n")}`,
    build(random, 30, 5000),
    build(random, 17, 5000),
    build(random, 12, 100000),
  ]
}
