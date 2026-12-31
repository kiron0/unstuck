function build(w: number, times: number[]) {
  return `${times.length} ${w}\n${times.join(" ")}`
}

function crowd(random: Random, n: number, w: number, last: number) {
  return build(w, Array.from({ length: n }, () => random(1, last)).sort((a, b) => a - b))
}

function small(random: Random) {
  return crowd(random, random(1, 10), random(1, 8), random(1, 20))
}

function large(random: Random) {
  return crowd(random, 200000, 5000000, 1000000000)
}

function edges(random: Random) {
  const n = 200000
  const list = (time: (i: number) => number) => Array.from({ length: n }, (_, i) => time(i))
  return [
    build(1, [1]),
    build(1000000000, [1, 1000000000]),
    build(999999999, [1, 1000000000]),
    build(1000000000, list((i) => i + 1)),
    build(1, list(() => 1000000000)),
    build(1, list((i) => i + 1)),
    build(100000, list((i) => (i < n / 2 ? 1 : 100002))),
    crowd(random, n, 10, 20000),
    crowd(random, 3000, 40, 1500),
  ]
}
