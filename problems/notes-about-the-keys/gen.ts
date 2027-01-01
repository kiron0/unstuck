function build(random: Random, n: number, m: number, note: (i: number) => number[]) {
  const lines: string[] = []
  for (let i = 0; i < m; i++) {
    const [kind, a, other] = note(i)
    const b = other === a ? (a % n) + 1 : other
    lines.push(random(0, 1) ? `${kind} ${a} ${b}` : `${kind} ${b} ${a}`)
  }
  return [`${n} ${m}`, ...lines].join("\n")
}

function small(random: Random) {
  const n = random(2, 10)
  const share = random(20, 80)
  return build(random, n, random(1, 14), () => [random(1, 100) <= share ? 1 : 2, random(1, n), random(1, n)])
}

function large(random: Random) {
  const n = 200000
  return build(random, n, n, () => [random(1, 2), random(1, n), random(1, n)])
}

function edges(random: Random) {
  const n = 200000
  const line = (m: number, note: (i: number) => string) => Array.from({ length: m }, (_, i) => note(i)).join("\n")
  return [
    "2 1\n1 1 2",
    "2 1\n2 1 2",
    "2 2\n2 1 2\n1 2 1",
    "2 3\n2 1 2\n2 2 1\n1 1 2",
    `${n} ${n}\n${line(n, (i) => (i < n - 1 ? `1 ${i + 1} ${i + 2}` : `2 1 ${n}`))}`,
    `${n} ${n}\n${line(n, (i) => (i < n - 1 ? `1 ${i + 2} ${i + 1}` : `2 1 ${n}`))}`,
    `${n} ${n}\n${line(n, (i) => (i < n - 1 ? `1 ${n - i - 1} ${n - i}` : `2 1 ${n}`))}`,
    `1000 ${n}\n${line(n, (i) => (i < 999 ? `1 1000 ${i + 1}` : `2 ${1 + (i % 999)} 1000`))}`,
    build(random, 50000, n, (i) => [i % 2 ? 1 : 2, random(1, 50000), random(1, 50000)]),
    build(random, n, n, () => [2, random(1, n), random(1, n)]),
    build(random, 2, n, () => [2, 1, 2]),
    build(random, 2000, 3000, () => [random(1, 3) === 1 ? 2 : 1, random(1, 2000), random(1, 2000)]),
  ]
}
