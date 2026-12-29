function solve(input: string) {
  const [n, k, ...tiles] = input.trim().split(/\s+/).map(Number)

  const count = new Int32Array(n + 1)
  let most = 0
  let left = 0
  let longest = 0
  let first = 0
  for (let right = 0; right < n; right++) {
    most = Math.max(most, ++count[tiles[right]])
    if (right - left + 1 - most > k) count[tiles[left++]]--
    if (right - left + 1 > longest) {
      longest = right - left + 1
      first = left + 1
    }
  }

  return `${longest} ${first}`
}
