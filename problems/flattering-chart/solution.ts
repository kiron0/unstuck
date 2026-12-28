function solve(input: string) {
  const [n, k, ...sales] = input.trim().split(/\s+/).map(Number)

  const total = Array<number>(n + 1).fill(0)
  const works = (guess: number) => {
    let lowest = Infinity
    for (let day = 1; day <= n; day++) {
      total[day] = total[day - 1] + (sales[day - 1] >= guess ? 1 : -1)
      if (day >= k) lowest = Math.min(lowest, total[day - k])
      if (total[day] - lowest > 0) return true
    }
    return false
  }

  const sorted = [...sales].sort((one, other) => one - other)
  let good = 0
  let bad = n
  while (bad - good > 1) {
    const middle = (good + bad) >> 1
    if (works(sorted[middle])) good = middle
    else bad = middle
  }

  return sorted[good]
}
