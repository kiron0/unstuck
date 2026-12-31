function letters(random: Random, n: number, soup: number) {
  return Array.from({ length: n }, () => (random(1, 100) <= soup ? "S" : "N")).join("")
}

function build(people: string, plates: string) {
  return `${people.length}\n${people}\n${plates}`
}

function mix(random: Random, text: string) {
  const items = [...text]
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = items[i]
    items[i] = items[j]
    items[j] = item
  }
  return items.join("")
}

function small(random: Random) {
  const n = random(1, 12)
  const people = letters(random, n, random(20, 80))
  return build(people, random(1, 3) === 1 ? mix(random, people) : letters(random, n, random(20, 80)))
}

function large(random: Random) {
  return build(letters(random, 200000, 50), letters(random, 200000, 50))
}

function edges(random: Random) {
  const n = 200000
  const half = n / 2
  const people = letters(random, n, 50)
  return [
    "1\nS\nS",
    "1\nN\nS",
    build("S".repeat(n), "S".repeat(n)),
    build("S".repeat(n), "N".repeat(n)),
    build("S".repeat(half) + "N".repeat(half), "N".repeat(half) + "S".repeat(half)),
    build("S".repeat(n - 1) + "N", "N" + "S".repeat(n - 1)),
    build("S".repeat(n - 1) + "N", "S".repeat(n - 2) + "NN"),
    build(people, mix(random, people)),
    build(letters(random, n, 1), letters(random, n, 99)),
    build(letters(random, 2000, 50), letters(random, 2000, 50)),
  ]
}
