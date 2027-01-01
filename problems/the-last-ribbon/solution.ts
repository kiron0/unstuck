const choose = [
  [1, 0, 0],
  [1, 1, 0],
  [1, 2, 1],
]

function waysDown(rows: number, place: number) {
  let result = 1
  while (rows > 0) {
    result = (result * choose[rows % 3][place % 3]) % 3
    rows = Math.floor(rows / 3)
    place = Math.floor(place / 3)
  }
  return result
}

function solve(input: string) {
  const [, ribbons] = input.trim().split("\n")
  const n = ribbons.length

  let sum = 0
  for (let i = 0; i < n; i++) sum += waysDown(n - 1, i) * "rgb".indexOf(ribbons[i])
  const last = n % 2 === 0 ? (3 - (sum % 3)) % 3 : sum % 3

  return "rgb"[last]
}
