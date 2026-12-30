function solve(input: string) {
  const [[n], first, second] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many rows for this way")
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) if ((first[i] === first[j]) !== (second[i] === second[j])) return i + 1
  }
  return 0
}
