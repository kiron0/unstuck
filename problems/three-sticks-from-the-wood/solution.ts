function solve(input: string) {
  const [n, ...sticks] = input.trim().split(/\s+/).map(Number)
  sticks.sort((one, other) => one - other)

  let ways = 0
  for (let long = 2; long < n; long++) {
    let left = 0
    let right = long - 1
    while (left < right) {
      if (sticks[left] + sticks[right] > sticks[long]) {
        ways += right - left
        right--
      } else {
        left++
      }
    }
  }

  return ways
}
