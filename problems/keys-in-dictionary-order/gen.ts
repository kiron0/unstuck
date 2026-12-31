function build(hotels: number[][]) {
  return [hotels.length, ...hotels.map((hotel) => hotel.join(" "))].join("\n")
}

function list(length: number, item: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  const most = [20, 130, 1500][random(0, 2)]
  return build(list(random(1, 6), () => {
    const n = random(1, most)
    return [n, random(1, n)]
  }))
}

function large(random: Random) {
  return build(list(2000, () => {
    const n = random(1, 100000000) * 1000000 - random(0, 999999)
    return [n, 1 + ((random(0, 100000000) * 1000000 + random(0, 999999)) % n)]
  }))
}

function edges(random: Random) {
  const top = 100000000000000
  return [
    "1\n1 1",
    build(list(2000, () => [top, top])),
    build(list(2000, () => [top - 1, top - 1])),
    build(list(2000, (i) => [top, i + 1])),
    build(list(2000, (i) => [top, top - i])),
    build(list(15, (i) => [10 ** i, 10 ** i])),
    build(list(14, (i) => [10 ** (i + 1) - 1, 10 ** (i + 1) - 1])),
    build(list(130, (i) => [130, i + 1])),
    build(list(2000, (i) => [10000 + (i % 7), 1 + ((i * 5) % 10000)])),
    build(list(2000, () => {
      const n = 10 ** random(1, 14) + random(-1, 1)
      return [n, Math.max(1, n - random(0, 9))]
    })),
  ]
}
