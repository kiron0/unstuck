function build(k: number, guests: number[][]) {
  return [`${guests.length} ${k}`, ...guests.map((guest) => guest.join(" "))].join("\n")
}

function list(n: number, guest: (i: number) => number[]) {
  return Array.from({ length: n }, (_, i) => guest(i))
}

function small(random: Random) {
  const n = random(1, 9)
  const most = [4, 30, 1000000000][random(0, 2)]
  return build(random(0, n), list(n, () => [random(1, most), random(1, most)]))
}

function large(random: Random) {
  return build(random(80000, 120000), list(200000, () => [random(1, 1000000000), random(1, 1000000000)]))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1 0\n1 1000000000",
    "1 1\n1000000000 1",
    build(0, list(n, () => [1, top])),
    build(n, list(n, () => [top, 1])),
    build(n / 2, list(n, () => [top, top])),
    build(n / 2, list(n, (i) => (i % 2 ? [1, top] : [top, 1]))),
    build(n / 2, list(n, (i) => [i + 1, 2 * i + 1])),
    build(1000, list(5000, () => [random(1, 10), random(1, 10)])),
    build(1500, list(3000, () => { const base = random(1, top - 100); return [base + random(0, 100), base + random(0, 100)] })),
  ]
}
