function solve(input: string) {
  const [[n, k], strengths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  strengths.sort((a, b) => a - b)

  const count = (most: number) => {
    let pairs = 0
    let left = 0
    for (let right = 0; right < n; right++) {
      while (strengths[right] - strengths[left] > most) left++
      pairs += right - left
    }
    return pairs
  }

  let low = 0
  let high = strengths[n - 1] - strengths[0]
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (count(middle) >= k) high = middle
    else low = middle + 1
  }

  return String(low)
}
