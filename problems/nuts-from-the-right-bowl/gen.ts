function build(bowls: number[][]) {
  return [bowls.length, ...bowls.map((bowl) => bowl.join(" "))].join("\n")
}

function list(length: number, bowl: (i: number) => number[]) {
  return build(Array.from({ length }, (_, i) => bowl(i)))
}

function small(random: Random) {
  const n = random(1, 4)
  const most = [30, 14, 7, 5][n - 1]
  return list(n, () => [random(1, most), random(1, most)])
}

function large(random: Random) {
  return list(200000, () => [random(1, 1000000000), random(1, 1000000000)])
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1\n1 1",
    "1\n2 1",
    "1\n3 7",
    `1\n${top} ${top}`,
    `1\n${top} ${top - 1}`,
    `2\n${top} ${top}\n${top} ${top}`,
    "2\n1 3\n2 3",
    list(n, () => [top, top]),
    list(n - 1, () => [top, top]),
    list(n, () => [random(1, top), 1]),
    list(n, (i) => (i < n - 1 ? [2, 1] : [1, 1])),
    list(n, (i) => [(i >> 1) + 1, top]),
    list(n, (i) => (i < n - 1 ? [random(1, 3), random(1, 3)] : [536870912, top])),
    list(3, () => [random(1, 20), random(1, 20)]),
  ]
}
