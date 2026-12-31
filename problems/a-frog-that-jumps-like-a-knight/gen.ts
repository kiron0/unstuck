function build(n: number, k: number, r: number, c: number) {
  return `${n} ${k}\n${r} ${c}`
}

function small(random: Random) {
  const n = random(1, 9)
  return build(n, random(0, 5), random(1, n), random(1, n))
}

function large(random: Random) {
  return build(40, 500, random(1, 40), random(1, 40))
}

function edges() {
  return [
    build(1, 0, 1, 1),
    build(1, 500, 1, 1),
    build(2, 1, 2, 1),
    build(3, 500, 1, 1),
    build(3, 499, 2, 2),
    build(4, 500, 2, 3),
    build(40, 0, 40, 40),
    build(40, 500, 1, 40),
    build(39, 499, 20, 20),
    build(8, 6, 1, 1),
    build(13, 6, 7, 7),
  ]
}
