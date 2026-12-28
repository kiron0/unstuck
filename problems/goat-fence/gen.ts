function build(random: Random, n: number, reach: number) {
  const posts = new Set<string>()
  while (posts.size < n) posts.add(`${random(-reach, reach)} ${random(-reach, reach)}`)
  return `${n}\n${[...posts].join("\n")}`
}

function small(random: Random) {
  return build(random, random(3, 9), random(1, 4))
}

function large(random: Random) {
  return build(random, 100000, 1000000)
}
