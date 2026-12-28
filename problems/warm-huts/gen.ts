function build(random: Random, n: number, m: number, top: number) {
  const stoves = Array.from({ length: n }, () => random(1, top))
  const pipes = Array.from({ length: m }, () => {
    const a = random(1, n)
    const b = ((a - 1 + random(1, n - 1)) % n) + 1
    return `${a} ${b} ${random(1, top)}`
  })
  return `${n} ${m}\n${stoves.join(" ")}\n${pipes.join("\n")}`
}

function small(random: Random) {
  return build(random, random(2, 7), random(1, 7), random(3, 20))
}

function large(random: Random) {
  return build(random, 100000, 200000, 1000000000)
}
