function shuffled(random: Random, n: number) {
  const order = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const item = order[i]
    order[i] = order[j]
    order[j] = item
  }
  return order
}

function build(random: Random, n: number, isBlue: (place: number) => boolean) {
  const order = shuffled(random, n)
  const next = new Array<number>(n).fill(0)
  order.forEach((wagon, i) => (next[wagon - 1] = order[i + 1] ?? 0))
  const places = shuffled(random, n).filter((place) => isBlue(place))
  const blue = (places.length > 0 ? places : [random(1, n)]).map((place) => order[place - 1])
  return `${n} ${blue.length} ${order[0]}\n${next.join(" ")}\n${blue.join(" ")}`
}

function small(random: Random) {
  const rare = random(1, 4)
  return build(random, random(1, 14), () => random(0, rare) === 0)
}

function large(random: Random) {
  const rare = random(1, 9)
  const flip = random(0, 1)
  return build(random, 200000, () => (random(0, rare) === 0) === (flip === 0))
}

function edges(random: Random) {
  const n = 200000
  return [
    build(random, 1, () => true),
    build(random, 2, (place) => place === 1),
    build(random, 2, (place) => place === 2),
    build(random, 2, () => true),
    build(random, 5, (place) => place % 2 === 1),
    build(random, 5, (place) => place % 2 === 0),
    build(random, n, () => true),
    build(random, n, (place) => place % 2 === 0),
    build(random, n, (place) => place === n),
    build(random, n, (place) => place > n / 2),
    build(random, 1500, () => random(0, 2) === 0),
  ]
}
