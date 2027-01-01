function build(jobs: number[][]) {
  return [jobs.length, ...jobs.map((job) => job.join(" "))].join("\n")
}

function list(length: number, job: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => job(i))
}

function job(random: Random, top: number) {
  const need = random(1, top)
  return [random(1, need), need]
}

function small(random: Random) {
  const top = random(1, 20)
  return build(list(random(1, 6), () => job(random, top)))
}

function large(random: Random) {
  return build(list(200000, () => job(random, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build([[1, 1]]),
    build([[1, top]]),
    build([[3, 3], [2, 2], [1, 1]]),
    build([[1, 5], [2, 6], [3, 7]]),
    build([[1, 9], [8, 9]]),
    build(list(n, () => [top, top])),
    build(list(n, () => [1, top])),
    build(list(n, (i) => [i + 1, top])),
    build(list(n, (i) => [1, i + 1])),
    build(list(n, (i) => (i ? [1, 2] : [1, top]))),
    build(list(n, () => job(random, 10))),
    build(list(n, () => {
      const use = random(1, top / 2)
      return [use, use + random(0, 3)]
    })),
  ]
}
