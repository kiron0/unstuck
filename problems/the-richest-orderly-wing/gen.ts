function build(random: Random, n: number, share: () => number, value: (place: number) => number) {
  const doors = Array.from({ length: n + 1 }, () => [0, 0])
  const places = new Array<number>(n + 1).fill(0)
  const work = [[1, 0, n]]
  let used = 1
  while (work.length > 0) {
    const [room, from, to] = work.pop()!
    const middle = from + Math.min(to - from - 1, Math.floor((to - from) * share()))
    places[room] = middle
    if (middle > from) {
      doors[room][0] = ++used
      work.push([used, from, middle])
    }
    if (middle + 1 < to) {
      doors[room][1] = ++used
      work.push([used, middle + 1, to])
    }
  }
  const names = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = n; i > 2; i--) {
    const j = random(2, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const lines = new Array<string>(n)
  for (let room = 1; room <= n; room++) {
    lines[names[room] - 1] = `${value(places[room])} ${names[doors[room][0]]} ${names[doors[room][1]]}`
  }
  return [n, ...lines].join("\n")
}

function small(random: Random) {
  const n = random(1, 12)
  const share = () => random(0, 99) / 100
  const most = [4, 20, 1000][random(0, 2)]
  if (random(0, 2) === 0) return build(random, n, share, () => random(-most, most))
  const base = random(-2 * n, n)
  return build(random, n, share, (place) => base + 2 * place + (random(1, 6) === 1 ? random(-4, 4) : 0))
}

function large(random: Random) {
  return build(random, 200000, () => random(1, 99) / 100, (place) => 5000 * place + (random(1, 3000) === 1 ? random(-90000, 90000) : 0))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  const half = () => 0.5
  return [
    "1\n-1000000000 0 0",
    "2\n3 2 0\n3 0 0",
    "2\n3 0 2\n3 0 0",
    "4\n5 2 0\n2 0 3\n4 0 4\n6 0 0",
    build(random, n, half, (place) => place - n / 2),
    build(random, n, () => 0, (place) => top - n + place),
    build(random, n, () => 1, (place) => top - n + place),
    build(random, n, () => 1, (place) => -place),
    build(random, n, half, (place) => -top + place),
    build(random, n, half, () => top),
    build(random, n, half, () => random(-top, top)),
    build(random, n, () => 0, (place) => (place === n - 1 ? 0 : place + 1)),
    build(random, 1500, () => random(0, 99) / 100, (place) => 10 * place + (random(1, 40) === 1 ? random(-300, 300) : 0)),
  ]
}
