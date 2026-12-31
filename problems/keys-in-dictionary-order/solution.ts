function branch(start: number, n: number) {
  let size = 0
  for (let from = start, to = start + 1; from <= n; from *= 10, to *= 10) {
    size += Math.min(n + 1, to) - from
  }
  return size
}

function find(n: number, k: number) {
  let key = 1
  let left = k - 1
  while (left > 0) {
    const size = branch(key, n)
    if (size <= left) {
      left -= size
      key++
    } else {
      left--
      key *= 10
    }
  }
  return key
}

function solve(input: string) {
  const [, ...hotels] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  return hotels.map(([n, k]) => find(n, k)).join("\n")
}
