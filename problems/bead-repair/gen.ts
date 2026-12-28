function chain(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function build(random: Random, n: number, m: number, kinds: number, prices: number[]) {
  return `${prices.join(" ")}\n${chain(random, n, kinds)}\n${chain(random, m, kinds)}`
}

function small(random: Random) {
  const most = [3, 9, 1000][random(0, 2)]
  return build(random, random(1, 6), random(1, 6), random(1, 4), [random(1, most), random(1, most), random(1, most)])
}

function large(random: Random) {
  return build(random, 2000, 2000, 4, [317, 501, 640])
}

function edges(random: Random) {
  const word = chain(random, 2000, 26)
  return [
    "7 5 3\na\na",
    "7 5 3\na\nb",
    "1 1 3\na\nb",
    "9 2 100\nab\nba",
    "1 1000 1000\na\nbcdefg",
    "1000 1 1000\nabcdefg\nx",
    `1000 1000 1000\n${"a".repeat(2000)}\n${"b".repeat(2000)}`,
    `1000 999 1000\n${"a".repeat(2000)}\nb`,
    `3 1000 1000\nb\n${"a".repeat(2000)}`,
    `5 6 20\n${word}\n${word.slice(1)}${word[0]}`,
    `1 1 1\n${word}\n${word}`,
    build(random, 2000, 1999, 1, [4, 9, 2]),
  ]
}
