const MOD = 1000000007

function solve(input: string) {
  const [[n, t], weights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  weights.sort((a, b) => a - b)
  const powers = [1]
  while (powers.length < n) powers.push((2 * powers[powers.length - 1]) % MOD)

  let left = 0
  let right = n - 1
  let groups = 0
  while (left <= right) {
    if (weights[left] + weights[right] > t) right--
    else groups = (groups + powers[right - left++]) % MOD
  }

  return groups
}
