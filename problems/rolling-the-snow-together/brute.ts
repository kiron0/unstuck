function solve(input: string) {
  const [[n], heaps] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many heaps for this way")
  const play = (row: number[]): number => {
    if (row.length === 1) return 0
    let best = -Infinity
    let value = row[0]
    for (let count = 2; count <= row.length; count++) {
      value += row[count - 1]
      best = Math.max(best, value - play([value, ...row.slice(count)]))
    }
    return best
  }
  return String(play(heaps))
}
