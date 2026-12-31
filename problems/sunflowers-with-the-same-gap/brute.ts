function solve(input: string) {
  const [[n, k], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("The field is too large for this way")
  let pairs = 0
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) if (Math.abs(heights[i] - heights[j]) === k) pairs++
  }
  return String(pairs)
}
