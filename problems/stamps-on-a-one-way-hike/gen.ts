function build(stamps: string, paths: number[][]) {
  return [`${stamps.length} ${paths.length}`, stamps, ...paths.map((path) => path.join(" "))].join("\n")
}

function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function shuffled(random: Random, n: number) {
  const list = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const item = list[i]
    list[i] = list[j]
    list[j] = item
  }
  return list
}

function oneWay(random: Random, n: number, m: number, reach: number) {
  const names = shuffled(random, n)
  return Array.from({ length: m }, () => {
    const from = random(0, n - 2)
    return [names[from], names[Math.min(n - 1, from + random(1, reach))]]
  })
}

function small(random: Random) {
  const n = random(2, 7)
  const paths = oneWay(random, n, random(0, 10), random(1, n))
  if (random(1, 5) === 1) paths.push([random(1, n), random(1, n)])
  return build(word(random, n, random(1, 4)), paths)
}

function large(random: Random) {
  const n = random(20000, 100000)
  return build(word(random, n, random(1, 26)), oneWay(random, n, 100000, random(1, 50)))
}

function edges(random: Random) {
  const n = 100000
  const line = Array.from({ length: n - 1 }, (_, i) => [i + 1, i + 2])
  return [
    build("a", []),
    build("a", [[1, 1]]),
    build("ab", [[1, 2], [2, 1]]),
    build("zz", [[2, 1]]),
    build("aabcad", [[1, 2], [2, 5], [3, 4], [4, 6], [6, 5]]),
    build("aaaa", [[1, 2], [1, 2], [3, 4], [4, 4]]),
    build("z".repeat(n), line),
    build("z".repeat(n), [...line, [n, 1]]),
    build("abcdefghijklmnopqrstuvwxyz".repeat(3846), line.slice(0, 99995)),
    build("q".repeat(n), []),
    build("ab".repeat(n / 2), Array.from({ length: n - 1 }, (_, i) => [i + 2, 1])),
    build("ba".repeat(n / 2), Array.from({ length: n - 1 }, (_, i) => [1, i + 2])),
    build(word(random, n, 3), oneWay(random, n, n, 2)),
    build(word(random, 400, 26), oneWay(random, 400, n, 400)),
  ]
}
