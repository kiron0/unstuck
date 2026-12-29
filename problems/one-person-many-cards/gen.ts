function name(number: number) {
  return (number * 7919 + 13).toString(36)
}

function build(cards: number[][]) {
  return `${cards.length}\n${cards.map((card) => [...new Set(card)].map(name).join(" ")).join("\n")}`
}

function list(length: number, card: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => card(i))
}

function some(random: Random, amount: number, most: number) {
  return Array.from({ length: amount }, () => random(0, most))
}

function small(random: Random) {
  const most = random(0, 14)
  return build(list(random(1, 9), () => some(random, random(1, 3), most)))
}

function large(random: Random) {
  return build(list(100000, () => some(random, 2, 220000)))
}

function edges(random: Random) {
  const n = 100000
  return [
    "1\na",
    "2\n1 2\n2 1",
    build([list(n * 2, (i) => [i]).flat()]),
    build(list(n, (i) => [i, i + 1])),
    build(list(n, (i) => [n - i, n - i - 1])),
    build(list(n, () => [7])),
    build(list(n, (i) => [i])),
    build([...list(n - 1, (i) => [i]), list(n - 1, (i) => [i]).flat()]),
    build(list(n, (i) => [i % 2 ? i : 0, i + n])),
    build(list(n, (i) => [i, Math.floor(i / 2) + n])),
    build(list(1000, () => some(random, 2, 2200))),
    build(list(1000, () => some(random, random(1, 4), 3000))),
  ]
}
