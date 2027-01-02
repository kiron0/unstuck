function build(a: number, b: number, dots: string) {
  return `${a} ${b}\n${dots.slice(0, 3)}\n${dots.slice(3, 6)}\n${dots.slice(6)}`
}

function small(random: Random) {
  const marks = Array.from({ length: 9 }, () => (random(1, 100) <= 62 ? "." : "#"))
  for (let i = 0; i < 9 && marks.filter((mark) => mark === ".").length > 7; i++) marks[i] = "#"
  const a = random(1, 5)
  return build(a, random(a, 7), marks.join(""))
}

function large(random: Random) {
  const marks = Array.from({ length: 9 }, () => ".")
  if (random(0, 1)) marks[random(0, 8)] = "#"
  return build(random(1, 4), random(8, 9), marks.join(""))
}

function edges() {
  return [
    build(1, 9, "........."),
    build(4, 9, "........."),
    build(9, 9, "........."),
    build(1, 1, "........."),
    build(1, 9, "#########"),
    build(1, 9, "####.####"),
    build(2, 2, ".#.######"),
    build(2, 2, "...######"),
    build(1, 9, "....#...."),
    build(1, 9, ".#.#.#.#."),
    build(1, 9, ".#.###.#."),
    build(8, 9, "#######.."),
    build(3, 3, ".###.###."),
    build(1, 9, ".......#."),
  ]
}
