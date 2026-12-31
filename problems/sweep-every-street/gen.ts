function build(n: number, streets: number[][]) {
  return [`${n} ${streets.length}`, ...streets.map((street) => street.join(" "))].join("\n")
}

function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function town(random: Random, n: number, extra: number, most: number) {
  const streets = list(n - 1, (i) => [i + 2, random(1, i + 1), random(1, most)])
  for (let i = 0; i < extra; i++) {
    const a = random(1, n)
    const b = random(1, n - 1)
    streets.push([a, b >= a ? b + 1 : b, random(1, most)])
  }
  return streets
}

function calm(random: Random, n: number, streets: number[][], left: number, most: number) {
  const ends = new Array<number>(n + 1).fill(0)
  for (const [a, b] of streets) {
    ends[a]++
    ends[b]++
  }
  const odd = list(n, (i) => i + 1).filter((crossing) => ends[crossing] % 2)
  while (odd.length > left) {
    const a = odd.splice(random(0, odd.length - 1), 1)[0]
    const b = odd.splice(random(0, odd.length - 1), 1)[0]
    streets.push([a, b, random(1, most)])
  }
  return streets
}

function small(random: Random) {
  const n = random(2, 5)
  return build(n, town(random, n, random(0, 8 - n), [3, 20][random(0, 1)]))
}

function large(random: Random) {
  return build(100, calm(random, 100, town(random, 100, 1850, 1000000), 16, 1000000))
}

function edges(random: Random) {
  const top = 1000000
  return [
    "2 1\n1 2 1000000",
    "2 2\n2 1 3\n1 2 1000000",
    build(2, list(1999, (i) => [1, 2, top - i])),
    build(100, list(100, (i) => [i + 1, ((i + 1) % 100) + 1, top])),
    build(100, list(99, (i) => [i + 1, i + 2, top])),
    build(16, list(15, (i) => [1, i + 2, top])),
    build(100, calm(random, 100, town(random, 100, 40, top), 16, top)),
    build(100, calm(random, 100, town(random, 100, 40, 3), 16, 3)),
    build(92, [...list(84, (i) => [i + 1, i + 2, top]), ...list(7, (i) => [9 * i + 5, i + 86, i + 1])]),
    build(16, list(16, (i) => list(i, (j) => [i + 1, j + 1, random(1, top)])).flat()),
    build(5, town(random, 5, 6, 9)),
    build(4, town(random, 4, 7, 9)),
  ]
}
