function build(random: Random, n: number, k: number, reach: number) {
  const lines = [`${n} ${k}`]
  for (let room = 2; room <= n; room++) lines.push(`${random(Math.max(1, room - reach), room - 1)} ${room}`)
  return lines.join("\n")
}

function small(random: Random) {
  return build(random, random(2, 10), random(1, 4), random(1, 9))
}

function large(random: Random) {
  return build(random, 50000, 100, 30)
}

function edges(random: Random) {
  const star = Array.from({ length: 49999 }, (_, i) => `1 ${i + 2}`)
  return ["2 1\n1 2", "2 100\n2 1", `50000 2\n${star.join("\n")}`, build(random, 50000, 100, 1), build(random, 50000, 1, 50000), build(random, 50000, 100, 50000)]
}
