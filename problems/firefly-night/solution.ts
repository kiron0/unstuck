function solve(input: string) {
  const [n, L, R] = input.trim().split(" ").map(Number)

  let total = 0
  let first = L
  while (first <= R && first <= n) {
    const flashes = Math.floor(n / first)
    const last = Math.min(R, Math.floor(n / flashes))
    total += flashes * (last - first + 1)
    first = last + 1
  }

  return total
}
