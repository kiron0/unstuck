function amount(word: string) {
  const count = new Map<string, bigint>()
  let total = 1n
  ;[...word].forEach((letter, i) => {
    count.set(letter, (count.get(letter) ?? 0n) + 1n)
    total = (total * BigInt(i + 1)) / count.get(letter)!
  })
  return total
}

function build(random: Random, word: string, k?: bigint) {
  const place = k ?? (amount(word) * BigInt(random(0, 999999))) / 1000000n + 1n
  return `${word}\n${place}`
}

function text(random: Random, length: number, letters: string) {
  return Array.from({ length }, () => letters[random(0, letters.length - 1)]).join("")
}

function small(random: Random) {
  return build(random, text(random, random(1, 7), ["ab", "abc", "eilst", "abcdefghijklmnopqrstuvwxyz"][random(0, 3)]))
}

function large(random: Random) {
  return build(random, text(random, 20, "abcdefghijklmnopqrstuvwxyz"))
}

function edges(random: Random) {
  const first = "abcdefghijklmnopqrst"
  const last = [...first].reverse().join("")
  return [
    "z\n1",
    `${"a".repeat(20)}\n1`,
    build(random, last, amount(last)),
    build(random, first, amount(first)),
    build(random, last, 1n),
    build(random, first, amount(first) - 1n),
    build(random, "ba".repeat(10)),
    build(random, "zzzzzzzzzzyyyyyyyyyy", 184756n),
    build(random, text(random, 20, "abc")),
    build(random, "bbaabba"),
    build(random, "gfedcba", 5040n),
  ]
}
