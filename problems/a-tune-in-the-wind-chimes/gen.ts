const letters = "abcdefghijklmnopqrstuvwxyz"

function text(length: number, letter: (i: number) => number) {
  return Array.from({ length }, (_, i) => letters[letter(i)]).join("")
}

function small(random: Random) {
  const kinds = random(1, 4)
  const letter = () => random(0, kinds - 1)
  return `${text(random(1, 30), letter)}\n${text(random(1, random(0, 1) ? 3 : 6), letter)}`
}

function large(random: Random) {
  return `${text(100000, () => random(0, 6))}\n${text(100, () => random(0, 6))}`
}

function edges(random: Random) {
  const n = 100000
  const few = () => random(0, 1)
  const all = () => random(0, 25)
  return [
    "a\na",
    "a\nb",
    "ab\nabc",
    `${text(n, () => 0)}\n${text(100, () => 0)}`,
    `${text(n, (i) => (i === n - 1 ? 1 : 0))}\n${text(100, (i) => (i === 99 ? 1 : 0))}`,
    `${text(n, (i) => (i === 0 ? 1 : 0))}\n${text(100, (i) => (i === 0 ? 1 : 0))}`,
    `${text(n, (i) => i % 26)}\n${text(100, (i) => 25 - (i % 26))}`,
    `${text(n, (i) => i % 26)}\n${text(100, () => 7)}`,
    `${text(n, (i) => i % 2)}\n${text(100, (i) => (i + 1) % 2)}`,
    `${text(3000, few)}\n${text(100, few)}`,
    `${text(3000, all)}\n${text(100, all)}`,
    `${text(3000, all)}\n${text(20, all)}`,
    `${text(3000, () => random(0, 3))}\n${text(8, () => random(0, 3))}`,
  ]
}
