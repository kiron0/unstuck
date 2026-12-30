function solve(input: string) {
  const [[n, t], stones] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many stones for this way")
  for (let j = 0; j < n; j++) for (let i = 0; i < j; i++) if (stones[i] + stones[j] === t) return `${i + 1} ${j + 1}`
  return "0 0"
}
