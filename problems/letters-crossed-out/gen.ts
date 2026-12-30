function text(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function part(random: Random, whole: string, length: number) {
  const places = new Set<number>()
  while (places.size < length) places.add(random(0, whole.length - 1))
  return [...places].sort((one, other) => one - other).map((place) => whole[place]).join("")
}

function build(random: Random, long: number, short: number, kinds: number) {
  const whole = text(random, long, kinds)
  return `${whole}\n${part(random, whole, short)}`
}

function small(random: Random) {
  const long = random(1, 10)
  const kinds = random(1, 4)
  if (random(1, 6) === 1) return `${text(random, long, kinds)}\n${text(random, random(1, 4), kinds)}`
  return build(random, long, random(1, Math.min(long, 5)), kinds)
}

function large(random: Random) {
  return build(random, 10000, 500, 2)
}

function edges(random: Random) {
  return [
    "a\na",
    "a\nb",
    "a\naa",
    "ooo\noo",
    `${"a".repeat(10000)}\n${"a".repeat(500)}`,
    `${"ab".repeat(5000)}\n${"ab".repeat(250)}`,
    `${"z".repeat(10000)}\n${"y".repeat(500)}`,
    build(random, 10000, 500, 26),
    `${"a".repeat(499)}\n${"a".repeat(500)}`,
    `${"a".repeat(500)}\n${"a".repeat(500)}`,
    build(random, 2000, 450, 3),
    build(random, 2000, 30, 26),
    build(random, 3000, 300, 1),
  ]
}
