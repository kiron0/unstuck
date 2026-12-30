function letters(random: Random) {
  const all = "abcdefghijklmnopqrstuvwxyz".split("")
  for (let i = 25; i > 0; i--) {
    const j = random(0, i)
    ;[all[i], all[j]] = [all[j], all[i]]
  }
  return all
}

function build(random: Random, n: number, group: number) {
  const all = letters(random)
  const groups: string[][] = []
  while (all.length) groups.push(all.splice(0, random(1, group)))
  const used = groups.slice(0, random(1, groups.length))
  const cuts = used.map(() => random(0, n)).sort((one, other) => one - other)
  cuts[used.length - 1] = n
  return used
    .map((kinds, i) => Array.from({ length: cuts[i] - (cuts[i - 1] ?? 0) }, () => kinds[random(0, kinds.length - 1)]).join(""))
    .join("")
}

function small(random: Random) {
  return build(random, random(1, 11), random(1, 4))
}

function large(random: Random) {
  return build(random, 200000, 5)
}

function edges(random: Random) {
  const n = 200000
  return [
    "a",
    "ab",
    "aba",
    "abcdefghijklmnopqrstuvwxyz",
    "z".repeat(n),
    `a${"b".repeat(n - 2)}a`,
    "abcdefghijklmnopqrstuvwxy".repeat(8000),
    `${"a".repeat(n / 2)}${"b".repeat(n / 2)}`,
    build(random, n, 1),
    build(random, 3000, 3),
    build(random, 3000, 2),
    "abacbdcedfegfhgihjikjlkmlnmonpoqprqsrtsutvuwvxwyxzyz",
  ]
}
