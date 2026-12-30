function solve(input: string) {
  const [[n, m], ...map] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const need = new Array(m + 1).fill(Infinity)
  need[m - 1] = 0

  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      need[j] = Math.max(0, Math.min(need[j], need[j + 1]) - map[i][j])
    }
  }

  return need[0]
}
