function solve(input: string) {
  const [[n], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 150) throw new Error("Too many books for this way")
  for (let size = 0; size < n; size++) {
    for (let start = 0; start + size <= n; start++) {
      const rest = [...heights.slice(0, start), ...heights.slice(start + size)]
      if (rest.every((height, i) => i === 0 || rest[i - 1] <= height)) return String(size)
    }
  }
  return ""
}
