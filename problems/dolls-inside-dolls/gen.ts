function dolls(random: Random, pairs: number, chance: number) {
  let row = ""
  let open = 0
  let left = pairs
  while (left > 0 || open > 0) {
    if (left > 0 && (open === 0 || random(1, 100) <= chance)) {
      row += "("
      open++
      left--
    } else {
      row += ")"
      open--
    }
  }
  return row
}

function build(row: string) {
  return `${row.length}\n${row}`
}

function small(random: Random) {
  return build(dolls(random, random(1, 9), random(35, 75)))
}

function large(random: Random) {
  return build(dolls(random, 100000, 51))
}

function edges(random: Random) {
  const n = 100000
  const half = n / 2
  return [
    "2\n()",
    build("(".repeat(n) + ")".repeat(n)),
    build("()".repeat(n)),
    build("(" + "()".repeat(n - 1) + ")"),
    build("(())".repeat(half)),
    build("(()".repeat(half) + ")".repeat(half)),
    build("(".repeat(half) + "())".repeat(half)),
    build(dolls(random, n, 90)),
    build(dolls(random, n, 50)),
    build(dolls(random, n, 10)),
    build("(".repeat(500) + ")".repeat(500)),
    build(dolls(random, 500, 55)),
  ]
}
