function build(lengths: number[]) {
  return `${lengths.length}\n${lengths.join(" ")}`
}

function list(length: number, item: (i: number) => number) {
  return Array.from({ length }, (_, i) => item(i))
}

function mixed(random: Random, n: number) {
  const lengths = list(n, (i) => random(Math.max(0, i - 3 * random(0, 2)), i))
  for (let i = n - 1; i > 0; i--) {
    const other = random(0, i)
    const length = lengths[i]
    lengths[i] = lengths[other]
    lengths[other] = length
  }
  return lengths
}

function small(random: Random) {
  const n = random(1, 6)
  if (random(1, 4) === 1) return build(list(n, () => random(0, n)))
  return build(mixed(random, n))
}

function large(random: Random) {
  return build(mixed(random, 2000))
}

function edges(random: Random) {
  const n = 2000
  return [
    build([0]),
    build([1]),
    build([1, 0]),
    build([2, 1, 0]),
    build([0, 1, 2, 3, 4]),
    build([5, 5, 5, 5, 0]),
    build(list(n, () => 0)),
    build(list(n, () => n)),
    build(list(n, (i) => i)),
    build(list(n, (i) => n - 1 - i)),
    build(list(n, (i) => (i === n - 1 ? 0 : i + 1))),
    build(list(n, (i) => (i < n / 2 ? n / 2 + i : 0))),
    build(list(n, () => random(0, n))),
  ]
}
