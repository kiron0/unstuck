function build(lines: string[]) {
  return [lines.length, ...lines].join("\n")
}

function work(random: Random, n: number, most: number, puts: number, asks: number) {
  let height = 0
  const lines = Array.from({ length: n - 1 }, () => {
    const dice = random(1, 100)
    if (dice <= asks) return "ask"
    if (!height || dice <= asks + puts) {
      height++
      return `put ${random(1, most)}`
    }
    height--
    return "take"
  })
  return build([...lines, "ask"])
}

function small(random: Random) {
  return work(random, random(1, 14), random(1, 6), 40, 30)
}

function large(random: Random) {
  return work(random, 200000, 1000000000, 34, 33)
}

function edges(random: Random) {
  const list = (length: number, line: (i: number) => string) => Array.from({ length }, (_, i) => line(i))
  return [
    "1\nask",
    "2\nput 1000000000\nask",
    build([...list(100000, () => "put 7"), ...list(100000, (i) => ["take", "ask"][i % 2])]),
    build([...list(66666, (i) => `put ${66666 - i}`), ...list(133332, (i) => ["take", "ask"][i % 2])]),
    build([...list(66666, (i) => `put ${i + 1}`), ...list(133332, (i) => ["take", "ask"][i % 2])]),
    build([...list(100000, (i) => `put ${1000000000 - i}`), ...list(100000, () => "ask")]),
    build(list(199998, (i) => ["put 5", "ask", "take"][i % 3]).concat("ask")),
    work(random, 200000, 3, 40, 20),
    work(random, 3000, 5, 38, 30),
  ]
}
