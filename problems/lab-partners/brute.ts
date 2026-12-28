function solve(input: string) {
  const [[n], ...argue] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const pair = (left: number[]): number => {
    if (left.length === 0) return 0
    const [first, ...others] = left
    return Math.min(...others.map((other) => argue[first][other] + pair(others.filter((student) => student !== other))))
  }
  return pair(Array.from({ length: n }, (_, i) => i))
}
