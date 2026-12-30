type Rule = [string, number, number, number]

function build(n: number, rules: Rule[]) {
  return [`${n} ${rules.length}`, ...rules.map((rule) => rule.join(" "))].join("\n")
}

function pair(random: Random, n: number) {
  const a = random(1, n)
  const b = random(1, n - 1)
  return [a, b < a ? b : b + 1]
}

function fitting(random: Random, n: number, m: number, last: number, slack: number) {
  const plan = Array.from({ length: n + 1 }, () => random(0, last))
  return Array.from({ length: m }, (): Rule => {
    const [a, b] = pair(random, n)
    const [early, late] = plan[a] <= plan[b] ? [a, b] : [b, a]
    const gap = plan[late] - plan[early]
    return random(0, 1) ? ["min", early, late, random(Math.max(0, gap - slack), gap)] : ["max", early, late, random(gap, gap + slack)]
  })
}

function small(random: Random) {
  const n = random(2, 4)
  if (random(0, 1)) return build(n, fitting(random, n, random(1, 7), 4, 0))
  return build(n, Array.from({ length: random(1, 6) }, (): Rule => {
    const [a, b] = pair(random, n)
    return [random(0, 1) ? "min" : "max", a, b, random(0, 4)]
  }))
}

function large(random: Random) {
  return build(500, fitting(random, 500, 5000, 900000, 100000))
}

function edges(random: Random) {
  const chain = Array.from({ length: 499 }, (_, i): Rule => ["min", 499 - i, 500 - i, 1000000])
  const back = Array.from({ length: 499 }, (_, i): Rule => ["max", 499 - i, 500 - i, 0])
  const filler = Array.from({ length: 4500 }, (): Rule => {
    const [a, b] = pair(random, 500)
    return ["max", Math.min(a, b), Math.max(a, b), 1000000]
  })
  return [
    build(2, [["max", 1, 2, 0], ["max", 2, 1, 0]]),
    build(2, [["min", 1, 2, 1], ["max", 1, 2, 0]]),
    build(3, [["min", 1, 2, 0], ["min", 2, 3, 0], ["min", 3, 1, 0]]),
    build(500, chain),
    build(500, [...chain, ["max", 1, 500, 1000000]]),
    build(500, [...back, ["min", 1, 500, 1]]),
    build(500, [...filler, ...chain.slice(0, 499).map(([kind, a, b]): Rule => [kind, a, b, 0]), ["min", 500, 1, 0]]),
    build(500, fitting(random, 500, 5000, 1000000, 0)),
  ]
}
