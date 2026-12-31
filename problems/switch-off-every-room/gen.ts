function build(random: Random, n: number, extra: number, upper: (i: number) => number) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const name = names[i]
    names[i] = names[j]
    names[j] = name
  }
  const seen = new Set<string>()
  const doors: string[] = []
  const add = (a: number, b: number) => {
    const key = `${Math.min(a, b)} ${Math.max(a, b)}`
    if (a === b || seen.has(key)) return
    seen.add(key)
    doors.push(random(0, 1) ? `${names[a]} ${names[b]}` : `${names[b]} ${names[a]}`)
  }
  for (let i = 1; i < n; i++) add(upper(i), i)
  for (let i = 0; i < extra; i++) add(random(0, n - 1), random(0, n - 1))
  return [`${n} ${doors.length}`, ...doors].join("\n")
}

function small(random: Random) {
  const reach = random(1, 6)
  return build(random, random(1, 7), random(0, 5), (i) => random(Math.max(0, i - reach), i - 1))
}

function large(random: Random) {
  return build(random, 15, 4, (i) => random(0, i - 1))
}

function edges(random: Random) {
  return [
    "1 0",
    "2 1\n2 1",
    build(random, 15, 0, (i) => i - 1),
    build(random, 15, 0, () => 0),
    build(random, 15, 0, (i) => (i - 1) >> 1),
    build(random, 15, 0, (i) => Math.max(0, i - 3)),
    build(random, 15, 2000, (i) => i - 1),
    build(random, 15, 12, (i) => random(0, i - 1)),
    build(random, 14, 3, (i) => (i < 7 ? i - 1 : i - 7)),
    build(random, 7, 0, () => 0),
  ]
}
