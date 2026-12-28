function build(random: Random, n: number, m: number, top: number) {
  const stoves = Array.from({ length: n }, () => random(1, top))
  const pipes = Array.from({ length: m }, () => {
    const a = random(1, n)
    const b = ((a - 1 + random(1, n - 1)) % n) + 1
    return `${a} ${b} ${random(1, top)}`
  })
  return `${n} ${m}\n${stoves.join(" ")}\n${pipes.join("\n")}`
}

function small(random: Random) {
  return build(random, random(2, 7), random(1, 7), random(3, 20))
}

function large(random: Random) {
  return build(random, 100000, 200000, 1000000000)
}

function edges(random: Random) {
  const n = 100000
  const list = (stove: number, pipe: (i: number) => string, m = n - 1) => `${n} ${m}\n${Array(n).fill(stove).join(" ")}\n${Array.from({ length: m }, (_, i) => pipe(i + 1)).join("\n")}`
  return [
    "2 1\n1 1\n1 2 1",
    "2 1\n5 9\n1 2 3",
    "2 2\n5 9\n1 2 4\n2 1 3",
    list(1000000000, (i) => `${i} ${i + 1} 1000000000`),
    list(1000000000, (i) => `${i + 1} ${i} 1`),
    list(1, (i) => `${i} ${i + 1} 1000000000`),
    list(1000000000, (i) => `${n} ${i} ${i}`),
    list(1000000000, () => "1 2 1", 200000),
    build(random, 100000, 200000, 3),
  ]
}
