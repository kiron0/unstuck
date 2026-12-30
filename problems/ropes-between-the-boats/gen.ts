function day(random: Random, n: number, q: number, untie: number) {
  const ropes: string[] = []
  const tied = new Set<string>()
  const lines = Array.from({ length: q }, () => {
    const full = tied.size >= (n * (n - 1)) / 2
    if (ropes.length && (full || random(1, 100) <= untie)) {
      const place = random(0, ropes.length - 1)
      const rope = ropes[place]
      ropes[place] = ropes[ropes.length - 1]
      ropes.pop()
      tied.delete(rope)
      const [a, b] = rope.split(" ")
      return random(0, 1) ? `- ${a} ${b}` : `- ${b} ${a}`
    }
    for (;;) {
      const a = random(1, n)
      const b = random(1, n)
      const rope = `${Math.min(a, b)} ${Math.max(a, b)}`
      if (a === b || tied.has(rope)) continue
      tied.add(rope)
      ropes.push(rope)
      return `+ ${a} ${b}`
    }
  })
  return [`${n} ${q}`, ...lines].join("\n")
}

function small(random: Random) {
  return day(random, random(2, 6), random(1, 14), random(10, 60))
}

function large(random: Random) {
  return day(random, 50000, 50000, 35)
}

function edges(random: Random) {
  const n = 50000
  const chain = Array.from({ length: n / 2 }, (_, i) => `${i + 1} ${i + 2}`)
  return [
    "2 1\n+ 1 2",
    [`${n} ${n}`, ...chain.map((rope) => `+ ${rope}`), ...chain.map((rope) => `- ${rope}`)].join("\n"),
    [`${n} ${n}`, ...Array.from({ length: n }, (_, i) => `${i % 2 ? "-" : "+"} 1 ${n}`)].join("\n"),
    day(random, 300, n, 48),
    day(random, 50000, 50000, 0),
    day(random, 700, 1400, 45),
  ]
}
