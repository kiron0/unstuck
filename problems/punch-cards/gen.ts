function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(0, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(2, 9), [3, 40, 1073741823][random(0, 2)])
}

function large(random: Random) {
  return build(random, 200000, 1073741823)
}

function edges() {
  const top = 1073741823
  const list = (card: (i: number) => number) => `200000\n${Array.from({ length: 200000 }, (_, i) => card(i)).join(" ")}`
  return ["2\n0 0", `2\n0 ${top}`, "2\n1 536870912", list((i) => (i % 2 ? top : 0)), list(() => top), list(() => 0), list((i) => (i ? 0 : 536870912)), list((i) => 1 << (i % 30))]
}
