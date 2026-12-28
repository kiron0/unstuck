function build(gain: number[], need: number[]) {
  return `${gain.length}\n${gain.join(" ")}\n${need.join(" ")}`
}

function shuffled(random: Random, list: number[]) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function small(random: Random) {
  const n = random(1, 9)
  const most = [2, 6, 1000000000][random(0, 2)]
  const need = Array.from({ length: n }, () => random(0, most))
  if (random(0, 3)) return build(shuffled(random, need), need)
  return build(Array.from({ length: n }, () => random(0, most)), need)
}

function large(random: Random) {
  const need = Array.from({ length: 200000 }, () => random(0, 1000000000))
  return build(shuffled(random, need), need)
}

function edges(random: Random) {
  const M = 1000000000
  const n = 200000
  const list = (value: (i: number) => number, length = n) => Array.from({ length }, (_, i) => value(i))
  const need = list(() => random(0, 9), 3000)
  return [
    "1\n0\n0",
    "1\n4\n5",
    "1\n5\n4",
    "2\n0 5\n5 0",
    "2\n2 2\n2 2",
    "3\n0 0 9\n3 3 3",
    build(list(() => M), list(() => M)),
    build(list(() => 0), list(() => 0)),
    build(list((i) => (i === n - 1 ? M : 0)), list((i) => (i < n - 1 ? 5000 : 5000))),
    build(list((i) => (i < n / 2 ? 0 : M)), list((i) => (i < n / 2 ? M : 0))),
    build(list(() => M - 1), list(() => M)),
    build(shuffled(random, need), need),
  ]
}
