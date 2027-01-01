function solve(input: string) {
  const [[n], limits] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const left = bestUpTo(limits)
  const right = bestUpTo([...limits].reverse()).reverse()
  let best = 0
  for (let top = 0; top < n; top++) best = Math.max(best, left[top] + right[top] - limits[top])
  return best
}

function bestUpTo(limits: number[]) {
  const sums: number[] = []
  const open: number[] = []
  for (let i = 0; i < limits.length; i++) {
    while (open.length > 0 && limits[open[open.length - 1]] > limits[i]) open.pop()
    const before = open.length > 0 ? open[open.length - 1] : -1
    sums.push((sums[before] ?? 0) + limits[i] * (i - before))
    open.push(i)
  }
  return sums
}
