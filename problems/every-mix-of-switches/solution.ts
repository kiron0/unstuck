const mod = 1000000007

function solve(input: string) {
  const [[n], numbers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let lamps = 0
  for (const number of numbers) {
    lamps |= number
  }

  let sum = lamps % mod
  for (let i = 1; i < n; i++) sum = (sum * 2) % mod
  return String(sum)
}
