function build(buttons: number[]) {
  return `${buttons.length}\n${buttons.join(" ")}`
}

const ALL = 2 ** 30 - 1

function small(random: Random) {
  const most = [7, 63, 1023, ALL][random(0, 3)]
  return build(Array.from({ length: random(1, 9) }, () => random(0, most)))
}

function large(random: Random) {
  return build(Array.from({ length: 200000 }, () => random(0, ALL)))
}

function edges(random: Random) {
  const list = (length: number, button: (i: number) => number) => Array.from({ length }, (_, i) => button(i))
  const base = list(9, () => random(1, ALL))
  const mix = () => base.reduce((sum, button) => (random(0, 1) ? sum ^ button : sum), 0)
  return [
    "1\n0",
    `1\n${ALL}`,
    "3\n8 9 5",
    "2\n7 7",
    build(list(30, (i) => 2 ** i)),
    build(list(30, (i) => 2 ** (i + 1) - 1)),
    build(list(200000, () => 0)),
    build(list(200000, (i) => 2 ** 29 + 2 ** (i % 29))),
    build(list(200000, (i) => i)),
    build(list(200000, mix)),
    build(list(1000, () => random(0, 255) * 4194304)),
  ]
}
