function isSquare(n: number) {
  const side = Math.round(Math.sqrt(n))
  return side * side === n
}

function fields(n: number) {
  if (isSquare(n)) return 1

  let rest = n
  while (rest % 4 === 0) rest /= 4
  if (rest % 8 === 7) return 4

  for (let side = 1; 2 * side * side <= n; side++) {
    if (isSquare(n - side * side)) return 2
  }
  return 3
}

function solve(input: string) {
  const [, ...farms] = input.trim().split("\n").map(Number)

  return farms.map(fields).join("\n")
}
