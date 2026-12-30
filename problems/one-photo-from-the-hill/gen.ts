function build(places: Iterable<string>) {
  const list = [...new Set(places)].filter((place) => place !== "0 0")
  if (!list.length) list.push("1 0")
  return `${list.length}\n${list.join("\n")}`
}

function some(random: Random, n: number, most: number) {
  return Array.from({ length: n }, () => `${random(-most, most)} ${random(-most, most)}`)
}

function small(random: Random) {
  return build(some(random, random(1, 10), random(1, 6)))
}

function large(random: Random) {
  return build(some(random, 100000, 1000000))
}

function edges(random: Random) {
  const n = 100000
  const far = 1000000
  return [
    "1\n0 -1",
    "2\n1 0\n0 1",
    "3\n1 0\n0 -1\n-1 0",
    "4\n1000000 999999\n-999999 1000000\n999999 1000000\n-1000000 999999",
    "2\n1000000 999999\n-1000000 999998",
    build(Array.from({ length: n }, (_, i) => `${i + 1} 0`)),
    build(Array.from({ length: n }, (_, i) => `${far} ${i - n / 2}`)),
    build(Array.from({ length: n }, (_, i) => (i % 2 ? `${far - i} ${i}` : `${-i - 1} ${i + 1 - far}`))),
    build(Array.from({ length: n }, (_, i) => [`${i + 1} 0`, `0 ${i + 1}`, `${-i - 1} 0`, `0 ${-i - 1}`][i % 4])),
    build(some(random, 3000, 1000000)),
    build(some(random, 3000, 30)),
    build(some(random, 2500, 1000).map((place) => place.replace("-", ""))),
  ]
}
