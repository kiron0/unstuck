function solve(input: string) {
  const [n, k, first, ...behind] = input.trim().split(/\s+/).map(Number)

  return `${first}\n${behind.join(" ")}`
}
