function build(random: Random, n: number, q: number, colours: number) {
  const socks = Array.from({ length: n }, () => random(1, colours))
  const questions = Array.from({ length: q }, () => {
    const [a, b] = [random(1, n), random(1, n)]
    return `${Math.min(a, b)} ${Math.max(a, b)}`
  })
  return `${n} ${q}\n${socks.join(" ")}\n${questions.join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 14), random(1, 6), random(1, 6))
}

function large(random: Random) {
  return build(random, 100000, 100000, 30000)
}
