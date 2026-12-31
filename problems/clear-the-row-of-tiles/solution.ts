function solve(input: string) {
  const [[n], tiles] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const known = new Int32Array(n * n * n)

  const best = (first: number, last: number, waiting: number): number => {
    if (first > last) return 0
    const state = (first * n + last) * n + waiting
    if (known[state]) return known[state]

    let result = (waiting + 1) ** 2 + best(first + 1, last, 0)
    for (let next = first + 1; next <= last; next++) {
      if (tiles[next] !== tiles[first]) continue
      result = Math.max(result, best(first + 1, next - 1, 0) + best(next, last, waiting + 1))
    }

    known[state] = result
    return result
  }

  return best(0, n - 1, 0)
}
