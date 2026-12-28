function solve(input: string) {
  const [[n], ...ways] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return Array.from({ length: n }, (_, i) => ways.findIndex(([l, r]) => l <= i + 1 && i + 1 <= r) + 1).join(" ")
}
