function log(random: Random, length: number, smudges: number, ins: number) {
  return Array.from({ length }, () => {
    const dice = random(1, 100)
    return dice <= smudges ? "?" : dice <= smudges + ins ? "+" : "-"
  }).join("")
}

function right(random: Random, length: number, smudges: number) {
  let cars = 0
  let text = ""
  for (let left = length; left > 0; left--) {
    const goesIn = cars === 0 || (cars < left - 1 && random(0, 1) === 1)
    cars += goesIn ? 1 : -1
    text += random(1, 100) <= smudges ? "?" : goesIn ? "+" : "-"
  }
  return text
}

function build(logs: string[]) {
  return [logs.length, ...logs].join("\n")
}

function small(random: Random) {
  return build(Array.from({ length: random(1, 6) }, () => log(random, random(1, 8), random(10, 70), random(10, 30))))
}

function large(random: Random) {
  return build(Array.from({ length: 4 }, () => right(random, 50000, 10)))
}

function edges(random: Random) {
  const n = 200000
  return [
    "3\n+\n-\n?",
    build(["+".repeat(n / 2) + "-".repeat(n / 2)]),
    build(["-".repeat(n / 2) + "+".repeat(n / 2)]),
    build(["?".repeat(n)]),
    build(["?".repeat(n / 2) + "-".repeat(n / 2)]),
    build(["?".repeat(n / 2 - 1) + "-".repeat(n / 2)]),
    build(["+".repeat(n / 2) + "?".repeat(n / 2)]),
    build([`${"?".repeat(n - 1)}+`]),
    build(Array.from({ length: 1000 }, () => log(random, 200, 30, 35))),
    build(Array.from({ length: 1000 }, () => right(random, 200, 20))),
    build(Array.from({ length: 1000 }, () => log(random, random(1, 12), 40, 30))),
  ]
}
