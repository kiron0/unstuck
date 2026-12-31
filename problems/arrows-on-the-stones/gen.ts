function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function build(random: Random, arrows: number[], q: number, near = false) {
  const n = arrows.length
  const names = list(n, (i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const name = names[i]
    names[i] = names[j]
    names[j] = name
  }
  const painted = new Array<number>(n)
  arrows.forEach((goal, i) => (painted[names[i] - 1] = names[goal]))
  const questions = list(q, () => {
    const a = random(1, n)
    if (!near) return `${a} ${random(1, n)}`
    let b = a
    for (let i = random(0, 40); i > 0; i--) b = painted[b - 1]
    return `${a} ${b}`
  })
  return [`${n} ${q}`, painted.join(" "), ...questions].join("\n")
}

function small(random: Random) {
  const n = random(1, 9)
  const reach = random(1, n)
  return build(random, list(n, (i) => Math.max(0, i - random(0, reach)) + (random(1, 4) === 1 ? random(0, n - 1 - i) : 0)), random(1, 9))
}

function large(random: Random) {
  const n = 200000
  return build(random, list(n, (i) => (i < 1000 ? (i + 1) % 1000 : i - random(1, 900))), n)
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1\n1\n1 1",
    "2 2\n1 2\n1 2\n2 2",
    build(random, list(n, (i) => (i + 1) % n), n),
    build(random, list(n, (i) => Math.max(0, i - 1)), n),
    build(random, list(n, (i) => (i === 0 ? n / 2 : i - 1)), n),
    build(random, list(n, (i) => i), n),
    build(random, list(n, () => 0), n),
    build(random, list(n, (i) => (i % 3 === 2 ? i - 2 : Math.min(n - 1, i + 1))), n, true),
    build(random, list(n, (i) => (i < 50 ? (i + 7) % 50 : (i - 1) >> 1)), n, true),
    build(random, list(n, () => random(0, n - 1)), n),
    build(random, list(2000, (i) => (i < 30 ? (i + 1) % 30 : i - random(1, 30))), 2000, true),
    build(random, list(2000, () => random(0, 1999)), 2000),
  ]
}
