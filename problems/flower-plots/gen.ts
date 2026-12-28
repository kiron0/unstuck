function build(random: Random, r: number, c: number, q: number, most: number, plot?: (i: number) => number[]) {
  const pair = (limit: number) => [random(1, limit), random(1, limit)].sort((a, b) => a - b)
  const rows = Array.from({ length: r }, () => Array.from({ length: c }, () => random(0, most)).join(" "))
  const plots = Array.from({ length: q }, (_, i) => {
    if (plot) return plot(i).join(" ")
    const [top, bottom] = pair(r)
    const [left, right] = pair(c)
    return `${top} ${left} ${bottom} ${right}`
  })
  return `${r} ${c} ${q}\n${rows.join("\n")}\n${plots.join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 6), random(1, 6), random(1, 6), [1, 9, 1000][random(0, 2)])
}

function large(random: Random) {
  return build(random, 500, 500, 100000, 1000)
}

function edges(random: Random) {
  return [
    build(random, 1, 1, 1, 0),
    build(random, 1, 1, 2, 1000, () => [1, 1, 1, 1]),
    build(random, 1, 500, 300, 1000),
    build(random, 500, 1, 300, 1000),
    build(random, 5, 7, 35, 9, (i) => [1 + Math.floor(i / 7), 1 + (i % 7), 1 + Math.floor(i / 7), 1 + (i % 7)]),
    build(random, 9, 9, 81, 9, (i) => [1 + Math.floor(i / 9), 1 + (i % 9), 9, 9]),
    build(random, 500, 500, 100000, 1000, () => [1, 1, 500, 500]),
    build(random, 500, 500, 100000, 1000, () => [2, 2, 499, 499]),
    build(random, 40, 60, 2000, 1000),
  ]
}
