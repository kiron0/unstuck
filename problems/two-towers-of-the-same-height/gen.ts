function build(heights: number[]) {
  return `${heights.length}\n${heights.join(" ")}`
}

function list(length: number, height: (i: number) => number) {
  return Array.from({ length }, (_, i) => height(i))
}

function small(random: Random) {
  const top = random(2, 25)
  return build(list(random(1, 9), () => random(1, top)))
}

function large(random: Random) {
  return build(list(100, () => random(150, 200)))
}

function edges(random: Random) {
  return [
    build([1]),
    build([20000]),
    build([10000, 10000]),
    build([1, 2]),
    build([9999, 10001]),
    build([1, 2, 4, 8, 16, 32, 64]),
    build([5, 1, 1, 1, 1, 1]),
    build(list(100, () => 200)),
    build(list(99, () => 200)),
    build(list(100, (i) => (i ? 1 : 19901))),
    build(list(100, (i) => (i < 99 ? 100 : 10100))),
    build([1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192]),
    build(list(100, (i) => i * 2 + random(1, 2))),
  ]
}
