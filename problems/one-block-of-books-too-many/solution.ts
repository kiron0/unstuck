function solve(input: string) {
  const [[n], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let right = n - 1
  while (right > 0 && heights[right - 1] <= heights[right]) right--
  if (right === 0) return "0"

  let fewest = right
  for (let left = 0; left === 0 || heights[left - 1] <= heights[left]; left++) {
    while (right < n && heights[right] < heights[left]) right++
    fewest = Math.min(fewest, right - left - 1)
  }

  return String(fewest)
}
