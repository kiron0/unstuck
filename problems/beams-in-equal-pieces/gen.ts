function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function build(beams: number[], plan: number[][]) {
  return [`${beams.length} ${plan.length}`, beams.join(" "), ...plan.map((line) => line.join(" "))].join("\n")
}

function stretch(random: Random, n: number) {
  const a = random(1, n)
  const b = random(1, n)
  return [Math.min(a, b), Math.max(a, b)]
}

function mixed(random: Random, n: number, q: number, length: () => number, wanted: () => number, changes: number) {
  const plan = list(q, (i) =>
    i > 0 && random(1, 100) <= changes ? [2, random(1, n), length()] : [1, ...stretch(random, n), wanted()])
  return build(list(n, length), plan)
}

function small(random: Random) {
  const most = [4, 12, 40][random(0, 2)]
  const step = random(1, 3)
  return mixed(random, random(1, 9), random(1, 9), () => step * random(1, most), () => step * random(1, 4), 50)
}

function rare(random: Random, n: number, step: number) {
  return () => (random(1, n) <= 2 ? random(1, 1000000000) : step * random(1, Math.floor(1000000000 / step)))
}

function large(random: Random) {
  return mixed(random, 100000, 100000, rare(random, 100000, 720720), () => 720720 / random(1, 16), 30)
}

function edges(random: Random) {
  const n = 100000
  const top = 1000000000
  return [
    "1 1\n1\n1 1 1 1000000000",
    "2 2\n1000000000 999999999\n1 1 2 1\n1 1 2 1000000000",
    build(list(n, () => top), list(n, () => [1, 1, n, top])),
    build(list(n, (i) => (i === n / 2 ? 999999999 : top)), list(n, () => [1, 1, n, top])),
    build(list(n, () => 1), list(n, (i) => (i < n - 1 ? [2, i + 1, 6 * random(1, 1000)] : [1, 1, n, 6]))),
    build(list(n, (i) => (i % 2 ? 701408733 : 433494437)), list(n, (i) => (i % 2 ? [2, random(1, n), 433494437] : [1, ...stretch(random, n), 1]))),
    mixed(random, n - 1, n, rare(random, n, 30), () => 30, 20),
    mixed(random, 65536, n, rare(random, 65536, 1000), () => 1000, 50),
    mixed(random, 60, 200, () => (random(1, 12) === 1 ? random(1, 100) : 6 * random(1, 9)), () => 6, 30),
    mixed(random, 47, 200, () => (random(1, 9) === 1 ? random(1, 100) : 4 * random(1, 9)), () => 2 * random(1, 2), 60),
  ]
}
