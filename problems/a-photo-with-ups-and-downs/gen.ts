function build(plan: string) {
  return `${plan.length + 1}\n${plan}`
}

function letters(random: Random, length: number, ups: number) {
  return Array.from({ length }, () => (random(1, 100) <= ups ? "U" : "D")).join("")
}

function small(random: Random) {
  return build(letters(random, random(1, 7), [20, 50, 80][random(0, 2)]))
}

function large(random: Random) {
  return build(letters(random, 2999, 50))
}

function edges(random: Random) {
  return [
    "2\nU",
    "2\nD",
    build("U".repeat(2999)),
    build("D".repeat(2999)),
    build("UD".repeat(1500).slice(0, 2999)),
    build("DU".repeat(1500).slice(0, 2999)),
    build("U".repeat(1500) + "D".repeat(1499)),
    build("D".repeat(1500) + "U".repeat(1499)),
    build("UUUUDDDD"),
    build("DDUUDDUU"),
    build(letters(random, 2999, 95)),
  ]
}
