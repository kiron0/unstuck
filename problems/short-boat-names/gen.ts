function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function small(random: Random) {
  const n = random(1, 11)
  return `${n} ${random(1, n)}\n${letters(random, n, [2, 4, 26][random(0, 2)])}`
}

function large(random: Random) {
  return `300000 150000\n${letters(random, 300000, 26)}`
}

function edges(random: Random) {
  const n = 300000
  const slope = Array.from({ length: n }, (_, i) => String.fromCharCode(97 + Math.floor((26 * i) / n))).join("")
  return [
    "1 1\nz",
    "3 2\nabc",
    "3 2\ncba",
    "4 2\naaaa",
    "5 5\nedcba",
    `${n} 1\n${letters(random, n, 26)}`,
    `${n} ${n}\n${letters(random, n, 26)}`,
    `${n} 150000\n${slope}`,
    `${n} 150000\n${[...slope].reverse().join("")}`,
    `${n} 200000\n${"z".repeat(n - 1)}a`,
    `14 6\n${letters(random, 14, 5)}`,
  ]
}
