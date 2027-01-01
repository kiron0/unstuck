function build(events: number[][]) {
  const all = events.some(([kind]) => kind === 3) ? events : [...events.slice(1), [3, 1]]
  return [all.length, ...all.map((event) => event.join(" "))].join("\n")
}

function list(length: number, event: (i: number) => number[]) {
  return build(Array.from({ length }, (_, i) => event(i)))
}

function small(random: Random) {
  const n = random(1, 16)
  const people = random(1, 6)
  return list(n, () => {
    const kind = random(1, 3)
    return [kind, random(1, kind === 3 ? Math.min(n, people) : people)]
  })
}

function large(random: Random) {
  const n = 200000
  return list(n, () => {
    const kind = [1, 1, 2, 3, 3][random(0, 4)]
    return [kind, kind === 3 ? random(1, 15000) : random(1, 60000)]
  })
}

function edges(random: Random) {
  const n = 200000
  const half = n / 2
  const top = 1000000000
  return [
    "1\n3 1",
    "3\n1 5\n2 5\n3 1",
    "5\n1 5\n2 5\n1 5\n3 1\n3 2",
    "4\n2 1\n1 1\n1 1\n3 2",
    list(n, (i) => (i < half ? [1, top - i] : [3, i - half + 1])),
    list(n, (i) => (i < half ? [1, i + 1] : i % 2 ? [3, 1] : [2, (i - half) / 2 + 1])),
    list(n, (i) => (i < half - 1 ? [1, i + 1] : i < n - 1 ? [2, n - i - 1 || 1] : [3, 1])),
    list(n, (i) => [(i % 3) + 1, i % 3 === 2 ? 1 : 77]),
    list(n, () => [1, 3]),
    list(n, () => [3, random(1, n)]),
    list(n, (i) => (i % 2 ? [3, random(1, 300)] : [random(1, 2), random(1, 300)])),
    list(3000, () => {
      const kind = random(1, 3)
      return [kind, random(1, kind === 3 ? 60 : 120)]
    }),
  ]
}
