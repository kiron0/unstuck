function build(n: number, notes: number[][]) {
  return `${n} ${notes.length}\n${notes.map((note) => note.join(" ")).join("\n")}`
}

function note(random: Random, n: number, top: number) {
  const a = random(1, n)
  const b = random(1, n - 1)
  return [a, b >= a ? b + 1 : b, random(1, top)]
}

function fromBalances(balances: number[]) {
  const left = [...balances]
  const notes: number[][] = []
  left.forEach((_, i) => {
    if (i === left.length - 1 || left[i] === 0) return
    notes.push(left[i] > 0 ? [i + 1, i + 2, left[i]] : [i + 2, i + 1, -left[i]])
    left[i + 1] += left[i]
  })
  return build(balances.length, notes)
}

function small(random: Random) {
  const n = random(2, 7)
  const top = random(1, 6)
  return build(n, Array.from({ length: random(1, 12) }, () => note(random, n, top)))
}

function large(random: Random) {
  const top = random(0, 1) ? 1000000 : 9
  return build(12, Array.from({ length: 1000 }, () => note(random, 12, top)))
}

function edges(random: Random) {
  return [
    build(2, [[1, 2, 5]]),
    build(2, [[1, 2, 5], [2, 1, 5]]),
    fromBalances([4, -3, -4, 3]),
    fromBalances([5, -4, -2, -3, 4]),
    fromBalances([1, 1, 1, -3]),
    fromBalances([5, 5, -2, -3, -4, -1]),
    fromBalances([1, 2, 3, 4, 5, 6, -6, -5, -4, -3, -2, -1]),
    fromBalances([1, 3, 9, 27, 81, 243, -2, -10, -20, -60, -100, -172]),
    fromBalances([100, 101, 103, 107, 115, 131, -99, -98, -104, -110, -120, -126]),
    fromBalances([11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1]),
    fromBalances([7, 8, 9, 10, 11, 12, -13, -6, -14, -5, -15, -4]),
    build(12, [[3, 9, 1000000]]),
    build(8, Array.from({ length: 30 }, () => note(random, 8, 3))),
  ]
}
