function build(games: number[][]) {
  return `${games.length}\n${games.map((game) => game.join(" ")).join("\n")}`
}

function some(random: Random, t: number, most: number) {
  return build(Array.from({ length: t }, () => [random(1, most), random(1, most)]))
}

function small(random: Random) {
  return some(random, random(1, 8), random(1, 60))
}

function close(random: Random, t: number) {
  const ratio = (1 + Math.sqrt(5)) / 2
  return build(Array.from({ length: t }, () => {
    const one = random(1, 600000000)
    const other = Math.round(one * ratio) + random(-2, 2)
    return random(0, 1) ? [one, other] : [other, one]
  }))
}

function large(random: Random) {
  return close(random, 100000)
}

function edges(random: Random) {
  const fibonacci = [1, 1]
  while (fibonacci[fibonacci.length - 1] + fibonacci[fibonacci.length - 2] <= 1000000000) fibonacci.push(fibonacci[fibonacci.length - 1] + fibonacci[fibonacci.length - 2])
  return [
    "1\n1 1",
    "2\n1000000000 1\n1 1000000000",
    "3\n1000000000 1000000000\n1000000000 999999999\n1000000000 500000000",
    build(fibonacci.slice(1).map((number, i) => [number, fibonacci[i]])),
    build(Array.from({ length: 100000 }, (_, i) => fibonacci.slice(-2 - (i % 2), -(i % 2) || undefined))),
    build(Array.from({ length: 100000 }, (_, i) => [Math.floor(i / 300) % 300 + 1, (i % 300) + 1])),
    some(random, 100000, 1000000000),
    some(random, 100000, 300),
    close(random, 1000),
  ]
}
