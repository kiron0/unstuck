function build(parts: number[]) {
  return `${parts.length}\n${parts.join(" ")}`
}

function spiral(random: Random, n: number, opening: number, gap: number) {
  const parts: number[] = []
  for (let i = 0; i < opening; i++) parts.push((parts[i - 2] ?? 0) + random(1, gap))
  for (let i = opening; i < n; i++) {
    const wall = parts[i - 2] ?? gap
    if (wall <= 1) break
    parts.push(Math.max(1, wall - random(i === opening ? 0 : 1, gap)))
  }
  return parts.slice(0, n)
}

function small(random: Random) {
  const kind = random(0, 2)
  if (kind === 0) return build(Array.from({ length: random(1, 8) }, () => random(1, 4)))
  const gap = random(1, 4)
  const parts = spiral(random, random(3, 14), random(1, 8), gap)
  return build(kind === 1 ? parts : [...parts, random(1, 12)])
}

function large(random: Random) {
  const n = 200000
  const gap = random(1, 9999)
  const parts = spiral(random, n - 1, random(50000, 150000), gap)
  return build([...parts, random(0, 1) ? 1000000000 : 1])
}

function edges() {
  const n = 200000
  const top = 1000000000
  const list = (length: number, part: (i: number) => number) => Array.from({ length }, (_, i) => part(i))
  return [
    build([5]),
    build([1, 1, 1]),
    build([1, 1, 1, 1]),
    build([1, 1, 2, 1, 1]),
    build([1, 1, 2, 2, 1, 1]),
    build([3, 3, 4, 2, 2]),
    build([1, 1, 2, 2, 3, 3, 4, 4, 10, 4, 4, 3, 3, 2, 2, 1, 1]),
    build([1, 1, 2, 2, 3, 3, 4, 4, 2, 4, 1, 3]),
    build([top, top, top, top]),
    build([top, top, top - 1, top - 1]),
    build(list(n, (i) => i + 1)),
    build(list(n, (i) => n - i)),
    build(list(n, (i) => (i < n - 1 ? i + 1 : top))),
    build(list(n, (i) => top - Math.floor(i / 2))),
  ]
}
