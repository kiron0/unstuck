function street(random: Random, n: number, parcels: number) {
  return Array.from({ length: n }, () => (random(1, 100) <= parcels ? "P" : "W")).join("")
}

function build(houses: string, q: number, line: (i: number) => string) {
  return [`${houses.length} ${q}`, houses, ...Array.from({ length: q }, (_, i) => line(i))].join("\n")
}

function mixed(random: Random, houses: string, q: number, changes: number) {
  const n = houses.length
  return build(houses, q, (i) => {
    if (i < q - 1 && random(1, 100) <= changes) return `1 ${random(1, n)}`
    const [a, b] = [random(1, n), random(1, n)].sort((one, other) => one - other)
    return `2 ${a} ${b}`
  })
}

function small(random: Random) {
  return mixed(random, street(random, random(1, 14), 50), random(1, 8), 35)
}

function large(random: Random) {
  return mixed(random, street(random, 100000, 50), 100000, 40)
}

function edges(random: Random) {
  const n = 100000
  return [
    "1 1\nP\n2 1 1",
    "1 3\nW\n1 1\n1 1\n2 1 1",
    mixed(random, "P".repeat(n / 2) + "W".repeat(n / 2), n, 0),
    mixed(random, "W".repeat(n / 2) + "P".repeat(n / 2), n, 50),
    mixed(random, "PW".repeat(n / 2), n, 10),
    build("P".repeat(n), n, (i) => (i < n - 1 ? `1 ${(i * 7919) % n + 1}` : `2 1 ${n}`)),
    build(street(random, n, 50), n, () => `2 2 ${n - 1}`),
    mixed(random, street(random, 65537, 45), n, 30),
    mixed(random, street(random, 3000, 50), 3000, 30),
    mixed(random, street(random, 1023, 55), 5000, 50),
  ]
}
