function build(h: number, w: number, k: number, hedge: (r: number, c: number) => boolean) {
  const lines = Array.from({ length: h }, (_, r) =>
    Array.from({ length: w }, (_, c) => {
      const corner = r + c === 0 || r + c === h + w - 2
      return !corner && hedge(r, c) ? "#" : "."
    }).join(""),
  )
  return [`${h} ${w} ${k}`, ...lines].join("\n")
}

function snake(w: number) {
  return (r: number, c: number) => r % 2 === 1 && c !== (r % 4 === 1 ? w - 1 : 0)
}

function small(random: Random) {
  const h = random(1, 7)
  const w = random(1, 6)
  const k = random(0, 3)
  if (random(1, 3) === 1) {
    const walls = snake(w)
    return build(h, w, k, (r, c) => (random(1, 8) === 1 ? !walls(r, c) : walls(r, c)))
  }
  const share = random(20, 85)
  return build(h, w, k, () => random(1, 100) <= share)
}

function large(random: Random) {
  return build(200, 200, 30, () => random(1, 100) <= 55)
}

function edges(random: Random) {
  const walls = snake(200)
  return [
    "1 1 0\n.",
    "1 2 0\n..",
    "1 3 0\n.#.",
    "1 3 1\n.#.",
    build(200, 200, 30, () => true),
    build(200, 200, 0, () => false),
    build(199, 200, 0, walls),
    build(199, 200, 30, walls),
    build(199, 200, 30, (r, c) => walls(r, c) || r === 197),
    build(200, 200, 30, () => random(1, 100) <= 45),
    build(200, 200, 28, (r, c) => (r + c) % 14 === 7),
    build(200, 200, 27, (r, c) => (r + c) % 14 === 7),
    build(200, 1, 30, (r) => r % 7 === 3),
    build(10, 10, 5, () => random(1, 100) <= 70),
  ]
}
