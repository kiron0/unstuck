function solve(input: string) {
  const [[n, k], ...masts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many masts for this way")
  let longest = -1
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const ground = masts[j][0] - masts[i][0]
      if (ground <= k) longest = Math.max(longest, masts[i][1] + ground + masts[j][1])
    }
  }
  return String(longest)
}
