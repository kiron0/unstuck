function solve(input: string) {
  const [n, L, R] = input.trim().split(" ").map(Number)
  const end = Math.min(n, R)
  if (end - L > 3000000) throw new Error("Too many fireflies for this way")
  let total = 0
  for (let firefly = L; firefly <= end; firefly++) total += (n - (n % firefly)) / firefly
  return total
}
