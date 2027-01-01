function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds)))
}

function reversed(strip: string[]) {
  return [...strip].reverse()
}

function build(a: string[], b: string[]) {
  return `${a.length}\n${a.join("")}\n${b.join("")}`
}

function related(random: Random, n: number, kinds: number, changes: number) {
  const a = letters(random, n, kinds)
  const b = reversed(a)
  const middle = Math.floor(n / 2)
  const core = random(0, middle)
  for (let i = core; i < middle; i++) b[n - 1 - i] = b[i]
  for (let i = 0; i < changes; i++) (random(0, 1) ? a : b)[random(0, n - 1)] = letters(random, 1, kinds)[0]
  return build(a, b)
}

function small(random: Random) {
  const n = random(2, 12)
  const kinds = random(1, 3)
  if (random(0, 2) === 0) return build(letters(random, n, kinds), letters(random, n, kinds))
  return related(random, n, kinds, random(0, 2))
}

function large(random: Random) {
  return related(random, 200000, 26, 0)
}

function edges(random: Random) {
  const n = 200000
  const word = letters(random, n, 26)
  const half = letters(random, n / 2, 26)
  const mirror = [...half, ...reversed(half)]
  const same = Array.from({ length: n }, () => "a")
  const odd = same.slice(1)
  const late = [...same]
  late[n - 1] = "b"
  const central = [...same]
  central[n / 2] = "b"
  return [
    build(["a", "b"], ["b", "a"]),
    build(["a", "b"], ["a", "b"]),
    build(["a", "a", "a"], ["a", "b", "a"]),
    build(["a", "b", "b", "a"], ["c", "b", "b", "c"]),
    build(same, same),
    build(odd, odd),
    build(same, late),
    build(same, central),
    build(word, reversed(word)),
    build(mirror, mirror),
    build(mirror, word),
    related(random, n - 1, 2, 0),
    related(random, 1400, 2, 1),
    related(random, 1401, 1, 1),
  ]
}
