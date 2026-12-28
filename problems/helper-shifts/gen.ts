function build(random: Random, n: number, m: number, k: number, top: number) {
  const room = Array.from({ length: m }, () => random(1, top))
  const wishes = Array.from({ length: k }, () => `${random(1, n)} ${random(1, m)}`)
  return `${n} ${m} ${k}\n${room.join(" ")}\n${wishes.join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 6), random(1, 4), random(1, 10), random(1, 3))
}

function large(random: Random) {
  return build(random, 500, 400, 1100, 2)
}
