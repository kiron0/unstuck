function solve(input: string) {
  const [, first, second] = input.trim().split("\n")
  if (first + second !== second + first) return "-"

  let a = first.length
  let b = second.length
  while (b > 0) [a, b] = [b, a % b]
  return first.slice(0, a)
}
