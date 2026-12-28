function build(random: Random, n: number, s: number, top: number, one: boolean) {
  const coins = new Set(one ? [1] : [])
  while (coins.size < n) coins.add(random(1, top))
  const list = [...coins]
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return `${n} ${s}\n${list.join(" ")}`
}

function small(random: Random) {
  const n = random(1, 4)
  return build(random, n, random(1, 7), random(n, 14), random(0, 4) > 0)
}

function large() {
  return `30 100\n${Array.from({ length: 30 }, (_, i) => (i < 29 ? i + 1 : 3000)).join(" ")}`
}

function edges(random: Random) {
  const list = (coin: (i: number) => number) => Array.from({ length: 30 }, (_, i) => coin(i)).join(" ")
  return [
    "1 1\n1",
    "1 100\n1",
    "1 100\n3000",
    "3 2\n1 3 4",
    "3 2\n4 3 1",
    "2 100\n2 3",
    `30 1\n${list((i) => i + 1)}`,
    `30 100\n${list((i) => i + 1)}`,
    `30 100\n${list((i) => 100 * i + 1)}`,
    `30 100\n${list((i) => 2 * i + 1)}`,
    `12 100\n1 2 4 8 16 32 64 128 256 512 1024 2048`,
    `30 100\n${list((i) => (i ? 2970 + i : 1))}`,
    build(random, 30, 100, 3000, true),
    build(random, 30, 100, 60, true),
  ]
}
