function solve(input: string) {
  const [[n, s, k], ...pairs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 60) throw new Error("Too many people for this way")
  const far = Array.from({ length: n + 1 }, (_, a) => Array.from({ length: n + 1 }, (_, b): number => (a === b ? 0 : 999)))
  for (const [a, b] of pairs) far[a][b] = far[b][a] = 1
  for (let c = 1; c <= n; c++) {
    for (let a = 1; a <= n; a++) {
      for (let b = 1; b <= n; b++) far[a][b] = Math.min(far[a][b], far[a][c] + far[c][b])
    }
  }
  const people = Array.from({ length: n }, (_, i) => i + 1).filter((person) => far[s][person] === k)
  return people.join(" ") || "-"
}
