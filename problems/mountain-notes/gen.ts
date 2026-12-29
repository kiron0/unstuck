function build(n: number, events: string[]) {
  return `${n} ${events.length}\n${events.join("\n")}`
}

function mixed(random: Random, n: number, q: number, most: number, right: number, ask: number) {
  const heights = Array.from({ length: n + 1 }, () => random(0, most))
  const events = Array.from({ length: q }, () => {
    const [a, b] = [random(1, n), random(1, n)]
    if (random(1, 100) <= ask) return `? ${a} ${b}`
    return `+ ${a} ${b} ${random(1, 100) <= right ? heights[b] - heights[a] : random(-most, most)}`
  })
  events[q - 1] = `? ${random(1, n)} ${random(1, n)}`
  return build(n, events)
}

function small(random: Random) {
  return mixed(random, random(1, 8), random(1, 14), [2, 20, 1000000000][random(0, 2)], random(40, 100), random(20, 60))
}

function large(random: Random) {
  return mixed(random, 100000, 200000, 1000000000, 90, 30)
}

function edges(random: Random) {
  const M = 1000000000
  const list = (n: number, event: (i: number) => string) => Array.from({ length: n }, (_, i) => event(i))
  return [
    "1 1\n? 1 1",
    "1 3\n+ 1 1 0\n+ 1 1 5\n? 1 1",
    "2 3\n+ 1 2 5\n+ 2 1 -5\n? 2 1",
    "2 3\n+ 1 2 5\n+ 2 1 5\n? 1 2",
    "3 1\n? 1 3",
    "4 4\n+ 1 2 1\n+ 3 1 1\n+ 4 3 1\n? 4 2",
    build(200000, [...list(199999, (i) => `+ ${i + 1} ${i + 2} ${M}`), "? 1 200000"]),
    build(200000, [...list(199999, (i) => `+ ${200000 - i} ${199999 - i} ${-M}`), "? 1 200000"]),
    build(131072, [
      ...list(131071, (i) => {
        const bit = (i + 1) & -(i + 1)
        return `+ ${i + 2 - bit} ${i + 2} ${bit}`
      }),
      ...list(68929, (i) => `? ${i + 1} ${131072 - i}`),
    ]),
    mixed(random, 2, 200000, 3, 50, 50),
    mixed(random, 1000, 2000, 1000, 80, 40),
  ]
}
