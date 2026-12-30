function solve(input: string) {
  const garland = input.trim()
  const n = garland.length

  const least = Array<number>(n + 1).fill(Infinity)
  const ways = Array<number>(n + 1).fill(0)
  least[0] = 0
  ways[0] = 1
  for (let middle = 0; middle < n; middle++) {
    for (const width of [0, 1]) {
      let left = middle
      let right = middle + width
      while (left >= 0 && right < n && garland[left] === garland[right]) {
        const pieces = least[left] + 1
        if (pieces < least[right + 1]) {
          least[right + 1] = pieces
          ways[right + 1] = ways[left]
        } else if (pieces === least[right + 1]) {
          ways[right + 1] = (ways[right + 1] + ways[left]) % 1000000007
        }
        left--
        right++
      }
    }
  }

  return `${least[n] - 1} ${ways[n]}`
}
