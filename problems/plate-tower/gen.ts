function build(random: Random, steps: number, colours: string, mistakes: number) {
  const tower: string[] = []
  let log = ""
  while (log.length < steps) {
    const plate = colours[random(0, colours.length - 1)]
    if (random(0, 99) < mistakes) log += plate.toLowerCase()
    else if (tower.length && random(0, 1)) log += tower.pop()!.toLowerCase()
    else {
      tower.push(plate)
      log += plate
    }
  }
  return log
}

function small(random: Random) {
  return build(random, random(1, 16), ["A", "AB", "XYZ"][random(0, 2)], random(0, 25))
}

function large(random: Random) {
  return build(random, 200000, "ABCDEFG", 0)
}

function edges(random: Random) {
  return ["A", "a", "aA", "Aa", "AA", "aa", "Ab", "AaBb", "ABab", "AbBa", `${"A".repeat(100000)}${"a".repeat(100000)}`, "Aa".repeat(100000), "A".repeat(200000), "a".repeat(200000), "aAa".repeat(66666), build(random, 200000, "AB", 1)]
}
