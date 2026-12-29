function solve(input: string) {
  const [n, k, ...houses] = input.trim().split(/\s+/).map(Number)

  const count = new Map<number, number>()
  let left = 0
  let photos = 0
  for (let right = 0; right < n; right++) {
    count.set(houses[right], (count.get(houses[right]) ?? 0) + 1)
    while (count.size > k) {
      const colour = houses[left++]
      const rest = count.get(colour)! - 1
      if (rest > 0) count.set(colour, rest)
      else count.delete(colour)
    }
    photos += right - left + 1
  }

  return photos
}
