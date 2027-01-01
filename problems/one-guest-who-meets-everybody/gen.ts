function build(stays: number[][]) {
  return [stays.length, ...stays.map((stay) => stay.join(" "))].join("\n")
}

function list(length: number, stay: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => stay(i))
}

function small(random: Random) {
  const top = random(2, 25)
  const long = random(0, 8)
  return build(
    list(random(1, 10), () => {
      const from = random(1, top)
      return [from, from + random(0, long)]
    }),
  )
}

function large(random: Random) {
  return build(
    list(200000, () => {
      const from = random(1, 999000000)
      return [from, from + random(0, 1000000)]
    }),
  )
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build([[1, 1]]),
    build([[1, 5], [5, 9]]),
    build([[1, 4], [5, 9]]),
    build([[3, 3], [3, 3], [4, 4]]),
    build(list(n, () => [1, top])),
    build(list(n, (i) => [i + 1, i + 1])),
    build(list(n, (i) => [i * 2 + 1, i * 2 + 3])),
    build([[1, top], ...list(n - 1, (i) => [i * 3 + 1, i * 3 + 2])]),
    build(list(n, (i) => [i + 1, top - i])),
    build(list(n, () => [top, top])),
    build(list(n, () => {
      const from = random(1, 1000)
      return [from, from + random(0, 20)]
    })),
  ]
}
