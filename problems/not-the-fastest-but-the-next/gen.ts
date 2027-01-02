function build(n: number, minutes: number, change: number, streets: number[][]) {
  return [[n, streets.length, minutes, change], ...streets].map((line) => line.join(" ")).join("\n")
}

function list<T>(length: number, item: (i: number) => T) {
  return Array.from({ length }, (_, i) => item(i))
}

function town(random: Random, n: number, extra: number, near: number, isEven: boolean) {
  const names = list(n, (i) => i + 1)
  for (let i = n - 2; i > 1; i--) {
    const j = random(1, i)
    const name = names[i]
    names[i] = names[j]
    names[j] = name
  }
  const known = new Set<number>()
  const streets: number[][] = []
  const add = (i: number, j: number) => {
    const key = Math.min(i, j) * n + Math.max(i, j)
    if (i === j || known.has(key) || (isEven && (i + j) % 2 === 0)) return
    known.add(key)
    streets.push(random(0, 1) ? [names[i], names[j]] : [names[j], names[i]])
  }
  for (let i = 1; i < n; i++) {
    const back = random(1, Math.min(i, near))
    add(i, isEven && back % 2 === 0 ? i - back + 1 : i - back)
  }
  for (let i = 0; i < extra; i++) {
    const a = random(0, n - 1)
    add(a, Math.max(0, a - random(1, near + 1)))
  }
  return streets
}

function small(random: Random) {
  const n = random(2, 8)
  return build(n, random(1, 6), random(1, 6), town(random, n, random(0, 5), random(1, 3), random(0, 1) === 0))
}

function large(random: Random) {
  const n = 100000
  const near = [1, 3, 50, n][random(0, 3)]
  return build(n, random(1, 1000), random(1, 1000), town(random, n, 100000, near, random(0, 1) === 0))
}

function edges(random: Random) {
  const n = 100000
  return [
    build(2, 1, 1, [[1, 2]]),
    build(2, 1000, 1000, [[2, 1]]),
    build(2, 1, 1000, [[1, 2]]),
    build(3, 2, 3, [[1, 2], [3, 1], [2, 3]]),
    build(3, 2, 3, [[1, 3], [2, 1], [3, 2]]),
    build(3, 5, 5, [[1, 3], [2, 1]]),
    build(4, 3, 3, [[1, 2], [2, 4], [1, 3], [3, 4]]),
    build(4, 3, 2, [[1, 2], [2, 4], [1, 3], [3, 4], [3, 2]]),
    build(5, 4, 7, [[1, 5], [3, 2], [4, 3], [4, 2], [5, 4]]),
    build(n, 1000, 1000, list(n - 1, (i) => [i + 1, i + 2])),
    build(n, 999, 1000, list(n - 1, (i) => [i + 2, i + 1])),
    build(n, 1, 1000, list(n - 1, (i) => (i === n - 2 ? [1, n] : [1, i + 2]))),
    build(300, random(1, 20), random(1, 20), town(random, 300, 100, 2, false)),
  ]
}
