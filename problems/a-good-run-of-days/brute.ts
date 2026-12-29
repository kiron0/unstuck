function solve(input: string) {
  const [n, k, ...coins] = input.trim().split(/\s+/).map(Number)
  if (n > 2500) throw new Error("Too many days for this way")
  for (let length = 1; length <= n; length++) {
    let sum = 0
    for (let day = 0; day < n; day++) {
      sum += coins[day]
      if (day >= length) sum -= coins[day - length]
      if (day >= length - 1 && sum >= k) return `${length} ${day - length + 2}`
    }
  }
  return -1
}
