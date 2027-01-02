function build(needs: number[], lists: number[][]) {
  return [[needs.length, lists.length], needs, ...lists.map((days) => [days.length, ...days])].map((line) => line.join(" ")).join("\n")
}

function list<T>(length: number, item: (i: number) => T) {
  return Array.from({ length }, (_, i) => item(i))
}

function someDays(random: Random, n: number, isFree: (day: number) => boolean) {
  const days = list(n, (i) => i + 1).filter(isFree)
  return days.length > 0 ? days : [random(1, n)]
}

function small(random: Random) {
  const n = random(1, 4)
  const m = random(1, 5)
  const rare = random(1, 3)
  const top = random(1, 3)
  return build(list(n, () => random(1, Math.min(m, top))), list(m, () => someDays(random, n, () => random(0, rare) > 0)))
}

function large(random: Random) {
  const n = 100
  const m = random(40, 100)
  const top = [1, 4, 10][random(0, 2)]
  const share = random(8, 60)
  const wide = random(0, 1)
  const lists = list(m, (i) => {
    const middle = random(1, n)
    return someDays(random, n, (day) => (wide ? random(1, 100) <= share : Math.abs(day - middle) <= (i % 7) * 5))
  })
  const counts = list(n, (i) => lists.filter((days) => days.includes(i + 1)).length)
  return build(counts.map((count) => Math.max(1, Math.min(count, random(1, top)))), lists)
}

function edges(random: Random) {
  const all = (n: number) => list(n, (i) => i + 1)
  return [
    build([1], [[1]]),
    build([2], [[1]]),
    build([2, 1], [[1], [2]]),
    build([2], [[1], [1]]),
    build([1, 1, 1], [[1, 2, 3]]),
    build([1, 1], [[1], [1]]),
    build([1, 1, 2], [[1, 2, 3], [3], [3]]),
    build(list(100, () => 10), list(100, () => all(100))),
    build(list(100, () => 1), list(100, (i) => [i + 1])),
    build(list(100, () => 1), [all(100)]),
    build(list(100, () => 1), list(100, (i) => (i === 99 ? [100] : [i + 1, i + 2]))),
    build(list(100, () => 10), list(11, () => all(100))),
    build(list(100, () => 10), list(9, () => all(100))),
    build(list(100, () => 2), list(100, (i) => someDays(random, 100, (day) => day <= i + 1))),
  ]
}
