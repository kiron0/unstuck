function build(words: string[], result: string) {
  return `${words.length}\n${words.join(" ")}\n${result}`
}

function alphabet(random: Random) {
  const letters = [..."abcdefghijklmnopqrstuvwxyz"]
  for (let i = 25; i > 0; i--) {
    const j = random(0, i)
    const letter = letters[i]
    letters[i] = letters[j]
    letters[j] = letter
  }
  return letters
}

function hidden(random: Random, n: number, most: number, kinds: number) {
  const letters = alphabet(random)
  for (;;) {
    const digits = Array.from({ length: kinds }, () => random(0, 9))
    const numbers = Array.from({ length: n }, () => {
      const length = random(1, most)
      const text = Array.from({ length }, () => digits[random(0, kinds - 1)]).join("")
      return Number(text)
    })
    const total = numbers.reduce((sum, number) => sum + number, 0)
    const texts = [...numbers, total].map(String)
    if (texts.some((text) => text.length > 7)) continue
    if (new Set(texts.join("")).size > 5 && kinds <= 5) continue
    const words = texts.map((text) => [...text].map((digit) => letters[Number(digit)]).join(""))
    return build(words.slice(0, n), words[n])
  }
}

function free(random: Random, n: number, most: number, kinds: number) {
  const letters = alphabet(random).slice(0, kinds)
  const words = Array.from({ length: n + 1 }, () =>
    Array.from({ length: random(1, most) }, () => letters[random(0, kinds - 1)]).join(""))
  return build(words.slice(0, n), words[n])
}

function small(random: Random) {
  const n = random(2, 3)
  return random(0, 1) ? hidden(random, n, random(1, 4), random(1, 3)) : free(random, n, random(1, 3), random(1, 4))
}

function large(random: Random) {
  return hidden(random, 5, 6, 10)
}

function edges(random: Random) {
  return [
    build(["a", "b"], "c"),
    build(["ab", "cd"], "e"),
    build(["a", "b", "c", "d", "e"], "fg"),
    build(["aaaaaaa", "b"], "aaaaaab"),
    build(["abcdefg", "hijabcd"], "gfedcba"),
    build(["ga", "hb", "ic", "jd", "fe"], "fgh"),
    build(["ha", "hb", "ic", "jd", "fe"], "gij"),
    build(["fghija", "fghijb", "fghijc", "fghijd", "fghije"], "abcdefg"),
    hidden(random, 5, 7, 10),
    hidden(random, 2, 7, 10),
    hidden(random, 3, 6, 10),
    hidden(random, 2, 6, 2),
  ]
}
