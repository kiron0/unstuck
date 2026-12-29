function number(random: Random, most: number) {
  return String(random(0, most))
}

function line(random: Random, items: number, most: number, brackets: number): string {
  const out: string[] = []
  const open: number[] = []
  for (let i = 0; i < items; i++) {
    if (i) out.push("+-*"[random(0, 2)])
    while (random(1, 100) <= brackets) {
      out.push("(")
      open.push(i)
    }
    out.push(number(random, most))
    while (open.length && random(1, 100) <= brackets + 5) {
      out.push(")")
      open.pop()
    }
  }
  return out.join("") + ")".repeat(open.length)
}

function small(random: Random) {
  return line(random, random(1, 9), random(1, 3) === 1 ? 1000000 : 12, random(0, 45))
}

function large(random: Random) {
  return line(random, 50000, 100, 30)
}

function edges(random: Random) {
  const deep = 99999
  return [
    "0",
    "1000000",
    "0-1",
    "((7))",
    "1-(1-(1-(1-1)))",
    `${"(".repeat(deep)}7${")".repeat(deep)}`,
    `${"1-(".repeat(49999)}5${")".repeat(49999)}`,
    `${"2*(3+".repeat(33000)}1${")".repeat(33000)}`,
    Array.from({ length: 100000 }, () => 9).join("-"),
    Array.from({ length: 100000 }, () => 9).join("*"),
    Array.from({ length: 28000 }, () => 999999).join("*"),
    line(random, 400, 1000000, 30),
    line(random, 900, 9, 40),
    line(random, 900, 9, 5),
  ]
}
