function build(needs: number[], coats: number[]) {
  return `${needs.length} ${coats.length}\n${needs.join(" ")}\n${coats.join(" ")}`
}

function list(length: number, size: (i: number) => number) {
  return Array.from({ length }, (_, i) => size(i))
}

function small(random: Random) {
  const most = [3, 10, 1000000000][random(0, 2)]
  return build(list(random(1, 9), () => random(1, most)), list(random(1, 9), () => random(1, most)))
}

function large(random: Random) {
  return build(list(200000, () => random(1, 1000000000)), list(200000, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1 1\n1\n1",
    "1 1\n2\n1",
    build(list(n, () => top), list(n, () => top)),
    build(list(n, () => top), list(n, () => top - 1)),
    build(list(n, (i) => i + 1), list(n, (i) => n - i)),
    build(list(n, (i) => i + 2), list(n, (i) => i + 1)),
    build([5], list(n, (i) => i + 1)),
    build(list(n, (i) => i + 1), [n]),
    build(list(300, () => random(1, 200)), list(300, () => random(1, 150))),
    build(list(300, () => random(1, 20)), list(200, () => random(1, 20))),
  ]
}
