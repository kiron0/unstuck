function build(n: number, violin: (i: number) => [number, number]) {
  return [n, ...Array.from({ length: n }, (_, i) => violin(i).join(" "))].join("\n")
}

function small(random: Random) {
  const most = random(1, 12)
  const late = random(2, 40)
  return build(random(1, 10), () => [random(1, most), random(1, late)])
}

function large(random: Random) {
  return build(200000, () => [random(1, 20000), random(1, 1000000000)])
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1\n1 1",
    "1\n2 1",
    "3\n1 1\n1 1\n1 1",
    build(n, () => [top, top]),
    build(n, () => [top, 1]),
    build(n, () => [1, top]),
    build(n, (i) => [n - i, top - n + i]),
    build(n, (i) => [i + 1, i + 1]),
    build(n, (i) => [n - i, 5000 * (i + 1)]),
    build(n, () => [random(1, top), random(1, top)]),
    build(1500, () => [random(1, 100), random(1, 30000)]),
    build(1500, () => [random(1, 100), random(1, 100)]),
    build(1500, (i) => [1500 - i, 20 * i + 1500]),
  ]
}
