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
