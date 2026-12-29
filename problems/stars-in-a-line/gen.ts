function build(random: Random, stars: number[][]) {
  const different = [...new Set(stars.map((star) => star.join(" ")))]
  for (let i = different.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[different[i], different[j]] = [different[j], different[i]]
  }
  return `${different.length}\n${different.join("\n")}`
}

function list(length: number, star: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => star(i))
}

function small(random: Random) {
  const most = [1, 2, 5, 10000000][random(0, 3)]
  const first = [random(-most, most), random(-most, most)]
  return build(random, [first, [first[0] + (first[0] ? -1 : 1), first[1]], ...list(random(0, 9), () => [random(-most, most), random(-most, most)])])
}

function large(random: Random) {
  return build(random, list(1000, () => [random(-10000000, 10000000), random(-10000000, 10000000)]))
}

function edges(random: Random) {
  const M = 10000000
  return [
    "2\n0 0\n0 1",
    `2\n${-M} ${-M}\n${M} ${M}`,
    "3\n0 0\n0 5\n0 -5",
    "3\n0 0\n5 0\n-5 0",
    `4\n${-M} ${-M}\n${M} ${M}\n0 1\n1 0`,
    build(random, list(1000, (i) => [7, i - 500])),
    build(random, list(1000, (i) => [i - 500, 7])),
    build(random, list(1000, (i) => [i * 9973 - 4900000, 5000000 - i * 9967])),
    build(random, list(1000, (i) => [i % 40, Math.floor(i / 40)])),
    build(random, list(1000, (i) => [i, i * i])),
    build(random, list(1000, (i) => [i % 2 ? M : -M, i - 500])),
    build(random, list(140, () => [random(-8, 8), random(-8, 8)])),
    build(random, list(100, () => [random(-M, M), random(-30, 30)])),
  ]
}
