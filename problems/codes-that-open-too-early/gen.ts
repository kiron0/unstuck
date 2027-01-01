function code(random: Random, length: number, most: number) {
  return Array.from({ length }, () => random(0, most)).join("")
}

function build(codes: string[]) {
  const different = [...new Set(codes)]
  return [different.length, ...different].join("\n")
}

function list(length: number, value: (i: number) => string) {
  return build(Array.from({ length }, (_, i) => value(i)))
}

function small(random: Random) {
  const most = [1, 2, 9][random(0, 2)]
  const longest = random(1, 5)
  return list(random(1, 9), () => code(random, random(1, longest), most))
}

function large(random: Random) {
  return list(100000, () => code(random, random(6, 10), 9))
}

function edges(random: Random) {
  const n = 100000
  const padded = (value: number, length: number) => String(value).padStart(length, "0")
  return [
    "1\n0",
    "2\n0\n00",
    "2\n012\n1",
    "3\n123\n12\n1",
    "3\n1\n12\n123",
    list(n, (i) => padded(i, 5)),
    list(n, (i) => padded(i, 10)),
    build(["0", ...Array.from({ length: n - 1 }, (_, i) => "0" + padded(i, 9))]),
    build([...Array.from({ length: n - 1 }, (_, i) => "0" + padded(i, 9)), "1"]),
    list(n, (i) => String(i)),
    list(10, (i) => "0".repeat(i + 1)),
    list(n, () => code(random, random(1, 10), 3)),
    list(2000, () => code(random, random(1, 6), 4)),
  ]
}
