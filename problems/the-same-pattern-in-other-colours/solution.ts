function solve(input: string) {
  const [[n], first, second] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const there = new Map<number, number>()
  const back = new Map<number, number>()

  for (let i = 0; i < n; i++) {
    const one = first[i]
    const other = second[i]
    if ((there.get(one) ?? other) !== other || (back.get(other) ?? one) !== one) return i + 1
    there.set(one, other)
    back.set(other, one)
  }

  return 0
}
