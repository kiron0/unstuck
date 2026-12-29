function build(random: Random, n: number, q: number, stretch: () => number[], most = 1000) {
  const lines = Array.from({ length: q }, (_, i) => {
    const [l, r] = stretch()
    return i === q - 1 || random(0, 1) ? `2 ${l} ${r}` : `1 ${l} ${r} ${random(Math.min(most, 1000), most)}`
  })
  return `${n} ${q}\n${lines.join("\n")}`
}

function any(random: Random, n: number) {
  return () => {
    const [one, other] = [random(1, n), random(1, n)]
    return [Math.min(one, other), Math.max(one, other)]
  }
}

function small(random: Random) {
  const n = random(1, 10)
  return build(random, n, random(1, 10), any(random, n), random(1, 9))
}

function large(random: Random) {
  return build(random, 200000, 200000, any(random, 200000))
}

function edges(random: Random) {
  const n = 200000
  const one = () => {
    const place = random(1, n)
    return [place, place]
  }
  const half = Array.from({ length: n / 2 }, () => `1 1 ${n} 1000`)
  const asked = Array.from({ length: n / 2 }, (_, i) => `2 ${i + 1} ${n - i}`)
  return [
    "1 1\n2 1 1",
    "1 3\n1 1 1 1000\n1 1 1 1\n2 1 1",
    "3 4\n1 3 3 7\n2 3 3\n2 1 2\n2 1 3",
    `${n} ${n}\n${half.join("\n")}\n${asked.join("\n")}`,
    build(random, n, n, () => [1, n]),
    build(random, n, n, one),
    build(random, n, n, () => [n - random(0, 20), n]),
    build(random, 1, n, () => [1, 1]),
    build(random, 2000, 2000, any(random, 2000)),
    build(random, 1023, 3000, any(random, 1023)),
    build(random, 1024, 3000, any(random, 1024)),
  ]
}
