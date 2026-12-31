function mix(random: Random, items: number[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = items[i]
    items[i] = items[j]
    items[j] = item
  }
  return items
}

function list(n: number, item: (i: number) => number) {
  return Array.from({ length: n }, (_, i) => item(i))
}

function near(random: Random, n: number, far: number) {
  const keys = list(n, (i) => i + random(0, far) + random(0, 999999) / 1000000)
  const order = list(n, (i) => i).sort((p, q) => keys[p] - keys[q])
  const places = new Array<number>(n)
  order.forEach((baker, place) => (places[baker] = place + 1))
  return places
}

function build(random: Random, contests: number[][]) {
  const n = contests[0].length
  const order = mix(random, list(n, (i) => i))
  return [n, ...order.map((baker) => contests.map((places) => places[baker]).join(" "))].join("\n")
}

function small(random: Random) {
  const n = random(1, 9)
  const far = [0, 2, 20][random(0, 2)]
  return build(random, [near(random, n, far), near(random, n, far), near(random, n, 20)])
}

function large(random: Random) {
  return build(random, [near(random, 200000, 2000), near(random, 200000, 2000), near(random, 200000, 2000)])
}

function edges(random: Random) {
  const n = 200000
  const up = list(n, (i) => i + 1)
  const down = list(n, (i) => n - i)
  return [
    "1\n1 1 1",
    "2\n2 2 1\n1 1 2",
    build(random, [up, up, up]),
    build(random, [up, up, down]),
    build(random, [up, down, up]),
    build(random, [down, up, up]),
    build(random, [near(random, n, n), near(random, n, n), near(random, n, n)]),
    build(random, [up, near(random, n, 5), near(random, n, 5)]),
    build(random, [near(random, 2000, 60), near(random, 2000, 60), near(random, 2000, 60)]),
    build(random, [near(random, 1999, 4000), near(random, 1999, 4000), near(random, 1999, 4000)]),
  ]
}
