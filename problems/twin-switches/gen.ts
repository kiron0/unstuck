function build(random: Random, n: number, k: number, top: number) {
  return `${n} ${k}\n${Array.from({ length: n }, () => random(0, top)).join(" ")}`
}

function small(random: Random) {
  const n = random(2, 9)
  return build(random, n, random(1, n - 1), [7, 31, 1048575][random(0, 2)])
}

function large(random: Random) {
  return build(random, 50000, 20000, 1048575)
}

function edges(random: Random) {
  const top = 1048575
  const list = (k: number, panel: (i: number) => number) => `50000 ${k}\n${Array.from({ length: 50000 }, (_, i) => panel(i)).join(" ")}`
  return ["2 1\n0 0", `2 1\n0 ${top}`, "4 1\n1 3 3 2", list(49999, () => 0), list(1, (i) => (i % 2 ? top : 0)), list(49998, (i) => (i === 0 ? top : 0)), list(49998, (i) => (i === 0 || i === 49999 ? i % 2 : 5)), list(49999, (i) => i), build(random, 50000, 1, top), build(random, 50000, 49999, top)]
}
