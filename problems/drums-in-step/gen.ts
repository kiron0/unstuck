function mixed(random: Random, items: number[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

function build(random: Random, beats: number[]) {
  return `${beats.length}\n${mixed(random, beats).join(" ")}`
}

function pick(random: Random, n: number, most: number) {
  const beats = new Set<number>()
  while (beats.size < n) beats.add(random(1, most))
  return build(random, [...beats])
}

function small(random: Random) {
  const most = random(8, 60)
  return pick(random, random(1, 8), most)
}

function large(random: Random) {
  return pick(random, 200000, 1000000)
}

function edges(random: Random) {
  const list = (n: number, beat: (i: number) => number) => Array.from({ length: n }, (_, i) => beat(i))
  const smooth = list(1000000, (i) => i + 1).filter((beat) => {
    for (const prime of [2, 3, 5, 7]) while (beat % prime === 0) beat /= prime
    return beat === 1
  })
  return [
    "1\n1",
    "1\n1000000",
    build(random, list(200000, (i) => i + 1)),
    build(random, list(200000, (i) => 1000000 - i)),
    build(random, list(200000, (i) => 5 * (i + 1))),
    build(random, list(20, (i) => 2 ** i)),
    build(random, list(3000, (i) => i + 1)),
    build(random, smooth),
    pick(random, 3000, 1000000),
    pick(random, 3000, 5000),
  ]
}
