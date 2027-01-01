function build(carpet: number[], lamps: number[][]) {
  return [lamps.length, carpet.join(" "), ...lamps.map((lamp) => lamp.join(" "))].join("\n")
}

function list(length: number, lamp: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => lamp(i))
}

function carpet(random: Random, most: number) {
  const left = random(-most, most - 1)
  const low = random(-most, most - 1)
  return [left, low, random(left + 1, most), random(low + 1, most)]
}

function small(random: Random) {
  const most = [3, 8, 20][random(0, 2)]
  return build(carpet(random, Math.ceil(most / 2)), list(random(1, 8), () => [random(-most, most), random(-most, most), random(1, most)]))
}

function large(random: Random) {
  const most = 1000000
  return build(carpet(random, most / 4), list(200000, () => [random(-most, most), random(-most, most), random(1, most)]))
}

function edges(random: Random) {
  const n = 200000
  const most = 1000000
  return [
    "1\n0 0 1 1\n-3 -4 5",
    "1\n0 0 1 1\n-3 -4 4",
    `1\n${most - 1} ${most - 1} ${most} ${most}\n${-most} ${-most} ${most}`,
    `2\n${-most} ${-most} ${most} ${most}\n0 0 1\n${most} ${most} 1`,
    build([-most, -most, most, most], list(n, () => [random(-most, most), random(-most, most), 1])),
    build([0, 0, 1, 1], list(n, () => [random(-most, most), random(-most, most), random(1, most)])),
    build([0, -most, 1, most], list(n, () => [random(-most, most), random(-most, most), random(1, most)])),
    build([-most, 0, most, 1], list(n, (i) => [i - n / 2, random(2, most), random(1, most)])),
    build([0, 0, 10, 10], list(n, (i) => [-3 * (i + 1), -4 * (i + 1), 5 * (i + 1) - (i % 2)])),
    build(carpet(random, 20), list(3000, () => [random(-40, 40), random(-40, 40), random(1, 30)])),
  ]
}
