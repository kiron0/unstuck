function build(random: Random, n: number, q: number, price: (i: number) => number, asks: number) {
  const prices = Array.from({ length: n }, (_, i) => price(i))
  const events = Array.from({ length: q }, (_, i) => {
    const house = random(1, n)
    return i === q - 1 || random(1, 100) <= asks ? `2 ${house}` : `1 ${house} ${price(house - 1)}`
  })
  return [`${n} ${q}`, prices.join(" "), ...events].join("\n")
}

function small(random: Random) {
  const most = [3, 12, 60][random(0, 2)]
  return build(random, random(1, 10), random(1, 12), () => random(1, most), 60)
}

function large(random: Random) {
  return build(random, 200000, 200000, () => random(1, 1000000000), 50)
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  const line = (q: number, event: (i: number) => string) => Array.from({ length: q }, (_, i) => event(i)).join("\n")
  const flat = new Array<number>(n).fill(top)
  return [
    "1 1\n5\n2 1",
    "2 2\n1000000000 1\n2 1\n2 2",
    "3 3\n1 9 9\n1 1 1000000000\n2 1\n2 3",
    build(random, n, n, () => top, 100),
    build(random, n, n, (i) => i + 1, 50),
    build(random, n, n, (i) => n - i, 50),
    `${n} ${n}\n1 ${flat.slice(1).join(" ")}\n${line(n, (i) => `2 ${n - i}`)}`,
    `${n} ${n}\n${flat.slice(1).join(" ")} 1\n${line(n, (i) => `2 ${i + 1}`)}`,
    `${n} ${n}\n${flat.join(" ")}\n${line(n, (i) => (i % 2 ? `2 ${i}` : `1 ${i + 1} ${i % 4 ? 1 : top}`))}`,
    build(random, 1, n, () => random(1, top), 50),
    build(random, n, n, () => (random(1, 20000) === 1 ? random(1, 1000) : top), 50),
    build(random, 3000, 3000, () => random(1, 6000), 50),
    build(random, 2999, 3000, () => (random(1, 300) === 1 ? random(1, 1000) : 5000), 70),
  ]
}
