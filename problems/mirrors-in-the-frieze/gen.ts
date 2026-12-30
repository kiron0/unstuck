function tiles(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function doubled(length: number) {
  let row = "a"
  for (let i = 1; row.length < length; i++) row = row + String.fromCharCode(97 + (i % 26)) + row
  return row.slice(0, length)
}

function small(random: Random) {
  return tiles(random, random(1, 16), random(1, 3))
}

function large(random: Random) {
  return tiles(random, 200000, 2)
}

function edges(random: Random) {
  const n = 200000
  const half = tiles(random, n / 2, 3)
  return [
    "a",
    "a".repeat(n),
    "ab".repeat(n / 2),
    "abc".repeat(n / 3),
    doubled(n),
    half + [...half].reverse().join(""),
    `${"a".repeat(n / 2)}b${"a".repeat(n / 2 - 1)}`,
    tiles(random, n, 26),
    tiles(random, 300, 2),
  ]
}
