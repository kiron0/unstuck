function build(huts: number[][]) {
  return [huts.length, ...huts.map((keys) => [keys.length, ...keys].join(" "))].join("\n")
}

function forest(random: Random, n: number, k: number) {
  const huts: number[][] = Array.from({ length: n }, () => [])
  for (let i = 0; i < k; i++) huts[random(0, n - 1)].push(random(1, n))
  return build(huts)
}

function small(random: Random) {
  const n = random(1, 8)
  return forest(random, n, random(0, 2 * n))
}

function large(random: Random) {
  return forest(random, 100000, 200000)
}

function edges(random: Random) {
  const n = 100000
  return [
    build([[]]),
    build([[1]]),
    build([[], [1]]),
    build(Array.from({ length: n }, (_, i) => (i < n - 1 ? [i + 2] : []))),
    build(Array.from({ length: n }, (_, i) => (i ? [i] : [n]))),
    build(Array.from({ length: n }, (_, i) => (i ? [] : Array.from({ length: n - 2 }, (_, j) => j + 2)))),
    forest(random, 2000, 2600),
  ]
}
