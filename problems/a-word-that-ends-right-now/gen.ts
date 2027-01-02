function build(words: string[], text: string) {
  const different = [...new Set(words)]
  return `${different.length}\n${different.join("\n")}\n${text}`
}

function word(random: Random, length: number, letters: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, letters))).join("")
}

function pieces(random: Random, words: string[], length: number) {
  const parts: string[] = []
  let size = 0
  while (size < length) {
    const part = words[random(0, words.length - 1)]
    parts.push(part)
    size += part.length
  }
  return parts.join("").slice(0, length)
}

function small(random: Random) {
  const letters = random(1, 3)
  const words = Array.from({ length: random(1, 8) }, () => word(random, random(1, 5), letters))
  return build(words, random(0, 1) ? word(random, random(1, 20), letters) : pieces(random, words, random(1, 20)))
}

function large(random: Random) {
  const letters = random(2, 26)
  const shared = word(random, 180, letters)
  const words = Array.from({ length: 2000 }, () => word(random, random(1, 20), letters) + (random(0, 1) ? shared : ""))
  return build(words, pieces(random, words, 40000))
}

function edges(random: Random) {
  const all = "a".repeat(200)
  const text = "a".repeat(40000)
  return [
    build(["a"], "a"),
    build(["a"], "b"),
    build(["ab"], "b"),
    build(["ear", "tear"], "tear"),
    build(["ear", "tear", "r", "ar"], "earntear"),
    build([all], all),
    build([all], "a".repeat(199)),
    build([all], text),
    build(Array.from({ length: 200 }, (_, i) => "a".repeat(i + 1)), text),
    build(Array.from({ length: 2000 }, (_, i) => word(random, 3, 26) + "a".repeat(190 + (i % 8))), text),
    build(["b" + "a".repeat(199), "a"], ("b" + "a".repeat(200)).repeat(190)),
    build("abcdefghijklmnopqrstuvwxyz".split(""), word(random, 40000, 26)),
    build(Array.from({ length: 50 }, () => word(random, random(1, 9), 2)), word(random, 5000, 2)),
  ]
}
