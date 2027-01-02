function build(ducks: number[][]) {
  return `${ducks.length}\n${ducks.map(([place]) => place).join(" ")}\n${ducks.map(([, speed]) => speed).join(" ")}`
}

function list(length: number, duck: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => duck(i))
}

function mix(random: Random, ducks: number[][]) {
  const result = [...ducks]
  for (let i = result.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = result[i]
    result[i] = result[j]
    result[j] = item
  }
  return result
}

function small(random: Random) {
  let place = 0
  const gap = random(1, 9)
  const top = random(0, 6)
  return build(mix(random, list(random(1, 10), () => [(place += random(1, gap)), random(-top, top)])))
}

function large(random: Random) {
  let place = 0
  const top = random(0, 1) ? 100000000 : 1000
  return build(mix(random, list(200000, () => [(place += random(1, 500)), random(-top, top)])))
}

function edges(random: Random) {
  const n = 200000
  const top = 100000000
  return [
    build([[1, 0]]),
    build([[1, 5], [6, 5]]),
    build([[6, 5], [1, 5]]),
    build([[1, 5], [6, 4]]),
    build([[1, -5], [6, -4]]),
    build([[top, top], [1, -top]]),
    build([[top, -top], [1, top]]),
    build(list(n, (i) => [i < n / 2 ? i + 1 : top - i, 0])),
    build(list(n, (i) => [i + 1, i])),
    build(list(n, (i) => [i + 1, -i])),
    build(mix(random, list(n, (i) => [500 * (i + 1), i % 2]))),
    build(mix(random, list(2000, (i) => [i * 7 + 1, random(-20, 20)]))),
  ]
}
