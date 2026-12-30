function solve(input: string) {
  const [n, ...poles] = input.trim().split(/\s+/).map(Number)

  let left = 0
  let right = n - 1
  let best = 0
  while (left < right) {
    best = Math.max(best, (right - left) * Math.min(poles[left], poles[right]))
    if (poles[left] < poles[right]) left++
    else right--
  }

  return best
}
