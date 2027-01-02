function build(red: number[], blue: number[], friends: number[][]) {
  return [[red.length, blue.length, friends.length], red, blue, ...friends].map((line) => line.join(" ")).join("\n")
}

function pairs(random: Random, a: number, b: number, count: number) {
  const chosen = new Set<string>()
  while (chosen.size < count) chosen.add(`${random(1, a)} ${random(1, b)}`)
  return [...chosen].map((pair) => pair.split(" ").map(Number))
}

function list<T>(length: number, card: (i: number) => T) {
  return Array.from({ length }, (_, i) => card(i))
}

function product(random: Random, primes: number[], top: number) {
  let card = 1
  for (;;) {
    const prime = primes[random(0, primes.length - 1)]
    if (card * prime > top) return card
    card *= prime
  }
}

function small(random: Random) {
  const a = random(1, 3)
  const b = random(1, 3)
  const card = () => (random(0, 2) ? product(random, [2, 2, 3, 5], random(1, 100)) : random(1, 100))
  return build(list(a, card), list(b, card), pairs(random, a, b, random(1, a * b)))
}

function large(random: Random) {
  const top = 1000000000
  const primes = [[2], [2, 3], [2, 3, 5, 7, 11], [31607, 31601, 2]][random(0, 3)]
  const card = () => (random(0, 5) ? product(random, primes, random(1, 4) * 250000000) : random(1, top))
  return build(list(100, card), list(100, card), pairs(random, 100, 100, 300))
}

function edges(random: Random) {
  const top = 1000000000
  return [
    build([1], [1], [[1, 1]]),
    build([4], [4], [[1, 1]]),
    build([49], [98], [[1, 1]]),
    build([7], [7], [[1, 1]]),
    build([36, 8], [6, 9], [[1, 1], [1, 2], [2, 1]]),
    build([2, 2], [2, 2], [[1, 1], [1, 2], [2, 1]]),
    build([999999937], [999999937], [[1, 1]]),
    build([31607 * 31607], [31607 * 31607], [[1, 1]]),
    build([2 ** 29], [2 ** 29], [[1, 1]]),
    build([2 ** 29], list(100, () => 2), list(100, (i) => [1, i + 1])),
    build(list(100, () => 2 ** 29), list(100, () => 2 ** 29), pairs(random, 100, 100, 300)),
    build(list(100, () => 999999937), list(100, () => 999999937), pairs(random, 100, 100, 300)),
    build(list(100, () => 223092870), list(100, () => 223092870), pairs(random, 100, 100, 300)),
    build(list(100, () => 2 ** random(1, 29)), list(100, () => 2 ** random(1, 9)), [...list(100, (i) => [i + 1, i + 1]), ...list(99, (i) => [i + 1, i + 2])]),
    build(list(100, () => random(top - 1000, top)), list(100, () => random(1, 1000)), pairs(random, 100, 100, 300)),
  ]
}
