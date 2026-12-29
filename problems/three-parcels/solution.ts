function solve(input: string) {
  const [n, x, ...weights] = input.trim().split(/\s+/).map(Number)
  weights.sort((one, other) => one - other)

  let best = Infinity
  for (let first = 0; first < n - 2; first++) {
    let left = first + 1
    let right = n - 1
    while (left < right) {
      const total = weights[first] + weights[left] + weights[right]
      const [gap, record] = [Math.abs(total - x), Math.abs(best - x)]
      if (gap < record || (gap === record && total < best)) best = total
      if (total < x) left++
      else right--
    }
  }

  return best
}
