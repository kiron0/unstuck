function build(lockers: (string | number)[]) {
  return [lockers.length, ...lockers].join("\n")
}

function list(length: number, item: (i: number) => string | number) {
  return Array.from({ length }, (_, i) => item(i))
}

function word(random: Random, length: number) {
  return Array.from({ length }, () => String.fromCharCode(random(97, 122))).join("")
}

function small(random: Random) {
  return build(list(random(1, 8), () => {
    if (random(0, 1)) return word(random, random(1, 3))
    return random(0, 1) ? 26 * random(1, 30) : random(1, [30, 800, 18278][random(0, 2)])
  }))
}

function far(random: Random) {
  return random(0, 999999) * 1000000000 + random(1, 1000000000)
}

function large(random: Random) {
  return build(list(100000, () => (random(0, 1) ? word(random, 10) : far(random))))
}

function edges(random: Random) {
  const top = 1000000000000000
  return [
    "1\n1",
    "1\na",
    "1\nz",
    "1\n1000000000000000",
    build(["zz", "zzz", 702, 703, 18278, 18279]),
    build(list(18000, (i) => i + 1)),
    build(list(100000, (i) => top - i)),
    build(list(100000, () => 26 * random(1, 1000000000))),
    build(list(10, (i) => "z".repeat(i + 1))),
    build(list(11, (i) => "a".repeat(i + 1))),
    build(list(10, (i) => 26 ** (i + 1))),
  ]
}
