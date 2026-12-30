function text(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function build(words: Iterable<string>) {
  const list = [...new Set(words)]
  return `${list.length}\n${list.join("\n")}`
}

function mixed(random: Random, n: number, length: number, kinds: number) {
  const words = new Set<string>()
  for (let tries = 0; words.size < n && tries < 4 * n; tries++) {
    const word = text(random, random(1, length), kinds)
    words.add(word)
    if (random(1, 3) > 1 || words.size >= n) continue
    const middle = text(random, random(0, 3), kinds)
    const symmetric = middle + [...middle].reverse().join("").slice(random(0, 1))
    const partner = random(0, 1) ? symmetric + [...word].reverse().join("") : [...word].reverse().join("") + symmetric
    if (partner.length <= length) words.add(partner)
  }
  return build(words)
}

function small(random: Random) {
  return mixed(random, random(1, 9), random(1, 6), random(1, 3))
}

function large(random: Random) {
  return mixed(random, 20000, 40, 2)
}

function every(length: number) {
  const words: string[] = []
  for (let size = 1; size <= length; size++) {
    for (let i = 0; i < 2 ** size; i++) words.push(i.toString(2).padStart(size, "0").replaceAll("0", "a").replaceAll("1", "b"))
  }
  return words
}

function edges(random: Random) {
  return [
    "1\na",
    "2\na\nb",
    "2\na\naa",
    build(Array.from({ length: 40 }, (_, i) => "a".repeat(i + 1))),
    build(every(13)),
    build(every(8)),
    build(Array.from({ length: 20000 }, (_, i) => "a".repeat(25) + i.toString(2).padStart(15, "0").replaceAll("0", "a").replaceAll("1", "b"))),
    mixed(random, 20000, 40, 26),
    mixed(random, 20000, 5, 26),
    mixed(random, 1000, 40, 3),
    mixed(random, 1000, 4, 5),
  ]
}
