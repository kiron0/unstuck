function solve(input: string) {
  const [[n, k], players] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let equal = 0
  let smaller = -Infinity
  for (let value = 2 ** 33; value >= 1; value /= 2) {
    let ones = 0
    for (const player of players) ones += Math.floor(player / value) % 2
    const zero = ones * value
    const one = (n - ones) * value
    const digit = Math.floor(k / value) % 2
    smaller = Math.max(smaller + Math.max(one, zero), digit === 1 ? equal + zero : -Infinity)
    equal += digit === 1 ? one : zero
  }
  return Math.max(equal, smaller)
}
