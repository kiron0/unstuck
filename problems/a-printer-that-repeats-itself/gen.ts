const top = 1000000000000000

function lengthOf(code: string) {
  let length = 0
  for (const sign of code) {
    length = sign >= "a" ? length + 1 : length * Number(sign)
    if (length >= top) return top
  }
  return length
}

function letters(random: Random, length: number, kinds = 26) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function far(random: Random, length: number) {
  const part = 100000000
  const place = random(0, Math.floor(length / part)) * part + random(1, part)
  return place <= length ? place : random(1, Math.min(length, part))
}

function build(random: Random, code: string, q: number) {
  const length = lengthOf(code)
  const places = Array.from({ length: q }, () => far(random, length))
  places[random(0, q - 1)] = length
  return `${code}\n${q}\n${places.join(" ")}`
}

function small(random: Random) {
  let code = letters(random, 1, 3)
  for (let i = random(0, 9); i > 0; i--) code += random(1, 3) === 1 ? String(random(2, 5)) : letters(random, 1, 5)
  return build(random, code, random(1, 6))
}

function large(random: Random) {
  let code = ""
  for (let i = 0; i < 30; i++) code += letters(random, 3300) + 2
  return build(random, code, 20)
}

function edges(random: Random) {
  return [
    "a\n1\n1",
    "z9\n2\n9 1",
    build(random, letters(random, 100000), 20),
    build(random, "k" + "9".repeat(99999), 20),
    build(random, "q" + "2".repeat(60), 20),
    build(random, letters(random, 99950) + "2".repeat(50), 20),
    build(random, letters(random, 20) + "3".repeat(29) + letters(random, 99951), 20),
    build(random, "ab2".repeat(33333), 20),
    build(random, "a" + "b9".repeat(49999), 20),
    `${letters(random, 9)}2${letters(random, 7)}3${letters(random, 5)}4\n20\n${Array.from({ length: 20 }, (_, i) => i * 13 + 1).join(" ")}`,
    build(random, "abc5de4fgh3i2jk", 20),
  ]
}
