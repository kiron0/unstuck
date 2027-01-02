function build(signs: string[], text: string) {
  return `${signs.length}\n${signs.join("\n")}\n${text}`
}

function word(random: Random, length: number, letters: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, letters))).join("")
}

function pieces(random: Random, signs: string[], length: number) {
  const parts: string[] = []
  for (let size = 0; size < length; ) {
    const part = random(0, 30) ? signs[random(0, signs.length - 1)] : word(random, 1, 2)
    parts.push(part)
    size += part.length
  }
  return parts.join("").slice(0, length)
}

function small(random: Random) {
  const width = random(1, 3)
  const letters = random(1, 2)
  const signs = Array.from({ length: random(1, 4) }, () => word(random, width, letters))
  return build(signs, random(0, 1) ? pieces(random, signs, random(1, 30)) : word(random, random(1, 30), letters))
}

function large(random: Random) {
  const width = [1, 3, 10, 50][random(0, 3)]
  const kinds = Array.from({ length: random(1, 5) }, () => word(random, width, 2))
  const signs = Array.from({ length: random(1, 12) }, () => kinds[random(0, kinds.length - 1)])
  return build(signs, pieces(random, kinds, 200000))
}

function edges(random: Random) {
  const n = 200000
  const list = (length: number, sign: (i: number) => string) => Array.from({ length }, (_, i) => sign(i))
  const cycle = list(1000, (i) => String.fromCharCode(97 + (i % 10), 97 + (Math.floor(i / 10) % 10), 97 + Math.floor(i / 100)))
  return [
    build(["a"], "a"),
    build(["a"], "b"),
    build(["ab", "ab"], "abab"),
    build(["ab", "ab"], "ab"),
    build(["ab", "ba"], "abab"),
    build(["aa", "aa"], "aaaaaaa"),
    build(list(20000, () => "a"), "a".repeat(n)),
    build(list(4000, () => "a".repeat(50)), "a".repeat(n)),
    build(list(2000, () => "a".repeat(50)), "a".repeat(n)),
    build(["a".repeat(49) + "b"], "a".repeat(n)),
    build(cycle, cycle.join("").repeat(60)),
    build(list(4000, () => word(random, 50, 26)), word(random, n, 26)),
  ]
}
