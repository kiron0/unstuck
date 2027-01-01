function build(heights: number[], parent: (hut: number) => number) {
  const n = heights.length
  const trails = Array.from({ length: n - 1 }, (_, i) => `${parent(i + 2)} ${i + 2}`)
  return [n, heights.join(" "), ...trails].join("\n")
}

function list(length: number, item: (i: number) => number) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  const n = random(1, 14)
  const top = random(1, 4)
  const back = random(1, 14)
  return build(list(n, () => random(0, top)), (hut) => random(Math.max(1, hut - back), hut - 1))
}

function large(random: Random) {
  return build(list(200000, () => random(0, 1000)), (hut) => random(1, hut - 1))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build([5], () => 1),
    build([5, 5], () => 1),
    build([0, 9, 4, 4], () => 1),
    build([1, 3, 2, 2, 3], () => 1),
    build([2, 1, 2, 1, 2], (hut) => hut - 1),
    build(list(n, () => top), (hut) => hut - 1),
    build(list(n, () => 7), () => 1),
    build(list(n, (i) => i), (hut) => hut - 1),
    build(list(n, (i) => n - i), (hut) => hut - 1),
    build(list(n, (i) => i % 2), (hut) => hut - 1),
    build(list(n, (i) => Math.abs(i - n / 2)), (hut) => hut - 1),
    build(list(n, () => random(0, top)), (hut) => Math.floor(hut / 2)),
    build(list(1000, () => random(0, 5)), (hut) => random(Math.max(1, hut - 3), hut - 1)),
  ]
}
