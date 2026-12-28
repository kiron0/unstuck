function build(random: Random, n: number, m: number, k: number, top: number) {
  const list = (length: number) => Array.from({ length }, () => random(1, top)).join(" ")
  return `${n} ${m} ${k}\n${list(n)}\n${list(m)}`
}

function small(random: Random) {
  const [n, m] = [random(1, 6), random(1, 6)]
  return build(random, n, m, random(1, n * m), [4, 30, 1000000000][random(0, 2)])
}

function large(random: Random) {
  return build(random, 100000, 100000, 7000000000, 1000000000)
}

function edges(random: Random) {
  const n = 100000
  const list = (k: number, train: (i: number) => number, hotel: (i: number) => number) => {
    const places = Array.from({ length: n }, (_, i) => i)
    return `${n} ${n} ${k}\n${places.map(train).join(" ")}\n${places.map(hotel).join(" ")}`
  }
  return [
    "1 1 1\n1\n1",
    "1 1 1\n1000000000\n1000000000",
    "2 1 2\n1000000000 1\n1000000000",
    list(1, () => 1, () => 1),
    list(10000000000, () => 1000000000, () => 1000000000),
    list(10000000000, (i) => i + 1, (i) => 1000000000 - i),
    list(5000000000, (i) => (i % 2 ? 1 : 1000000000), (i) => (i % 2 ? 1 : 1000000000)),
    `1 ${n} ${n}\n5\n${Array.from({ length: n }, (_, i) => n - i).join(" ")}`,
    build(random, n, 1, 50000, 1000000000),
    build(random, 1000, 1000, 1, 1000000000),
  ]
}
