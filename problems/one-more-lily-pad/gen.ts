function build(rows: number, columns: number, pad: (r: number, c: number) => boolean) {
  const pond = Array.from({ length: rows }, (_, r) => Array.from({ length: columns }, (_, c) => (pad(r, c) ? "o" : ".")).join(""))
  return `${rows} ${columns}\n${pond.join("\n")}`
}

function small(random: Random) {
  const share = random(1, 9)
  return build(random(1, 5), random(1, 5), () => random(1, 10) <= share)
}

function large(random: Random) {
  return build(500, 500, () => random(1, 100) <= 55)
}

function edges(random: Random) {
  return [
    "1 1\n.",
    "1 1\no",
    build(500, 500, () => true),
    build(500, 500, () => false),
    build(500, 500, (r, c) => r !== 250 || c !== 250),
    build(500, 500, (r, c) => (r + c) % 2 === 0),
    build(500, 500, (r, c) => r % 2 === 0 || c === (r % 4 === 1 ? 499 : 0)),
    build(500, 500, (r) => r % 2 === 0),
    build(1, 500, (_, c) => c % 3 !== 1),
    build(500, 1, (r) => r !== 77 && r !== 300),
    build(40, 40, () => random(0, 1) === 1),
    build(40, 40, () => random(1, 100) <= 62),
    build(40, 40, (r, c) => r % 4 === 0 || c % 5 === 0),
  ]
}
