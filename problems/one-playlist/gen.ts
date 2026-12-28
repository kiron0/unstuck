function build(random: Random, k: number, n: number, m: number, longest: number) {
  const list = (length: number, low: number, high: number) => Array.from({ length }, () => random(low, high)).join(" ")
  return `${k} ${n} ${m}\n${list(k, 1, longest)}\n${list(n, 1, k)}\n${list(m, 1, k)}`
}

function small(random: Random) {
  return build(random, random(1, 4), random(1, 6), random(1, 6), 9)
}

function large(random: Random) {
  return build(random, 50, 2000, 2000, 1000)
}
