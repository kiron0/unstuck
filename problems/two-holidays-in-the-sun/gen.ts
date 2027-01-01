function build(n: number, a: number, b: number, minutes: (i: number) => number) {
  return `${n} ${a} ${b}\n${Array.from({ length: n }, (_, i) => minutes(i)).join(" ")}`
}

function small(random: Random) {
  const n = random(2, 14)
  const a = random(1, n - 1)
  const most = [3, 20, 1440][random(0, 2)]
  return build(n, Math.min(a, random(1, 13)), random(1, n - a), () => random(0, most))
}

function large(random: Random) {
  return build(200000, random(1, 90000), random(1, 90000), () => random(0, 1440))
}

function edges(random: Random) {
  const n = 200000
  return [
    "2 1 1\n0 0",
    "2 1 1\n1440 1440",
    "3 1 2\n5 5 9",
    "3 2 1\n9 5 5",
    build(n, 1, 1, () => random(0, 1440)),
    build(n, 1, n - 1, () => random(0, 1440)),
    build(n, n / 2, n / 2, () => 1440),
    build(n, 1000, 99000, (i) => (i > n / 2 ? 1440 : 1439)),
    build(n, 99000, 1000, (i) => (i > n / 2 ? 1440 : 1439)),
    build(n, 5000, 5000, (i) => (Math.abs(i - n / 2) < 5000 ? 1440 : 100)),
    build(n, 7, 13, () => 0),
    build(1500, 30, 110, () => random(0, 1440)),
    build(1500, 700, 20, (i) => (i % 97) * 10),
  ]
}
