function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function build(first: string, second: string) {
  return `${first.length} ${second.length}\n${first}\n${second}`
}

function change(border: string, place: number) {
  return border.slice(0, place) + (border[place] === "a" ? "b" : "a") + border.slice(place + 1)
}

function small(random: Random) {
  const stamp = letters(random, random(1, 4), random(1, 3))
  const first = stamp.repeat(random(1, 5))
  const second = stamp.repeat(random(1, 5))
  if (random(1, 3) === 1) return build(first, second)
  if (random(1, 2) === 1) return build(first, second.slice(0, random(1, second.length)))
  return build(change(first, random(0, first.length - 1)), second)
}

function large(random: Random) {
  const stamp = letters(random, 1000, 26)
  return build(stamp.repeat(198), stamp.repeat(random(100, 200)))
}

function edges(random: Random) {
  const n = 200000
  const half = letters(random, n / 2, 26)
  const pair = "ab".repeat(n / 2)
  return [
    "1 1\na\na",
    "1 1\na\nb",
    build("a".repeat(n), "a"),
    build("a".repeat(n), "a".repeat(n - 1)),
    build("a".repeat(n), "a".repeat(n - 2) + "b"),
    build(half + half, half),
    build(half + half, change(half, n / 2 - 1)),
    build(half + half, half + half),
    build(pair, pair.slice(0, n - 1)),
    build(pair, pair.slice(0, n - 2)),
    build("abc".repeat(800), "abc".repeat(500)),
    build("abcabd".repeat(400), "abcabd".repeat(300)),
  ]
}
