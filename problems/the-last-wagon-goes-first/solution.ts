function solve(input: string) {
  const [[n, first, k], behind] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const next = [0, ...behind]

  let end = first
  while (next[end]) end = next[end]
  next[end] = first

  const stay = n - (k % n)
  let last = first
  for (let i = 1; i < stay; i++) last = next[last]
  const start = next[last]
  next[last] = 0

  return `${start}\n${next.slice(1).join(" ")}`
}
