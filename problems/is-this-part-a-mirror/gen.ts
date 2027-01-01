function letter(random: Random, kinds: number) {
  return String.fromCharCode(96 + random(1, kinds))
}

function build(random: Random, sign: string[], m: number, kinds: number, change: number, reach: number) {
  const n = sign.length
  const now = [...sign]
  const events = Array.from({ length: m }, (_, i) => {
    if (i < m - 1 && random(1, 100) <= change) {
      const place = random(1, n)
      const partner = now[n - place]
      now[place - 1] = random(0, 1) ? partner : letter(random, kinds)
      return `1 ${place} ${now[place - 1]}`
    }
    if (random(0, 1)) {
      const a = random(1, Math.ceil(n / 2))
      return `2 ${a} ${n + 1 - a}`
    }
    const a = random(1, n)
    return `2 ${a} ${Math.min(n, a + random(0, reach))}`
  })
  return [`${n} ${m}`, sign.join(""), ...events].join("\n")
}

function mirror(random: Random, n: number, kinds: number) {
  const half = Array.from({ length: Math.ceil(n / 2) }, () => letter(random, kinds))
  return [...half, ...half.slice(0, Math.floor(n / 2)).reverse()]
}

function small(random: Random) {
  const kinds = [1, 2, 3][random(0, 2)]
  const n = random(1, 10)
  const sign = random(0, 1) ? mirror(random, n, kinds + 1) : Array.from({ length: n }, () => letter(random, kinds + 1))
  return build(random, sign, random(1, 12), kinds + 1, 50, 5)
}

function large(random: Random) {
  return build(random, mirror(random, 200000, 26), 200000, 26, 50, 100000)
}

function edges(random: Random) {
  const n = 200000
  const same = (length: number) => new Array<string>(length).fill("a")
  return [
    "1 1\na\n2 1 1",
    "2 1\nab\n2 1 2",
    "2 3\nab\n1 1 b\n2 1 2\n2 2 2",
    "3 4\naba\n1 1 c\n1 1 a\n2 1 3\n2 2 3",
    build(random, same(n), n, 1, 0, n),
    build(random, same(n), n, 1, 50, n),
    build(random, same(n), n, 2, 5, n),
    build(random, mirror(random, n - 1, 26), n, 26, 50, 1000),
    build(random, mirror(random, n, 2), n, 2, 0, n),
    build(random, Array.from({ length: n }, (_, i) => "ab"[i % 2]), n, 2, 1, n),
    build(random, ["q"], n, 26, 50, 1),
    build(random, mirror(random, 2999, 3), 3000, 3, 40, 2000),
    build(random, same(3000), 3000, 2, 20, 30),
  ]
}
