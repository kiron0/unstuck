function solve(input: string) {
  const [[n, d], climbs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (d > n) return "-1"

  let before = new Array<number>(n).fill(Infinity)
  for (let day = 1; day <= d; day++) {
    const now = new Array<number>(n)
    const lowestOf = new Array<number>(n)
    const stack: number[] = []
    for (let i = 0; i < n; i++) {
      let lowest = i > 0 ? before[i - 1] : day === 1 ? 0 : Infinity
      while (stack.length > 0 && climbs[stack[stack.length - 1]] <= climbs[i]) {
        lowest = Math.min(lowest, lowestOf[stack.pop()!])
      }
      const higher = stack.length > 0 ? now[stack[stack.length - 1]] : Infinity
      now[i] = Math.min(lowest + climbs[i], higher)
      lowestOf[i] = lowest
      stack.push(i)
    }
    before = now
  }

  return String(before[n - 1])
}
