function solve(input: string) {
  const [[n], numbers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const letters = [Infinity].concat(numbers)
  const order = numbers.map((_, i) => i + 1).sort((one, other) => letters[one] - letters[other])

  const below = new Int32Array(n + 1)
  const above = new Int32Array(n + 1)
  order.forEach((letter, i) => {
    below[letter] = order[i - 1] ?? 0
    above[letter] = order[i + 1] ?? 0
  })
  for (let i = n; i > 0; i--) {
    above[below[i]] = above[i]
    below[above[i]] = below[i]
  }

  const passed = new Int32Array(n + 1)
  passed[0] = -1
  for (let i = 1; i <= n; i++) {
    const box = passed[below[i]] > passed[above[i]] ? below[i] : above[i]
    passed[i] = passed[box] + 1
  }
  return passed.subarray(1).join(" ")
}
