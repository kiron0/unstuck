function solve(input: string) {
  const [[n], ...doors] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 7) throw new Error("Too many rooms for this way")
  const far: number[][] = Array.from({ length: n + 1 }, (_, a) => Array.from({ length: n + 1 }, (_, b) => (a === b ? 0 : 99)))
  for (const [a, b] of doors) far[a][b] = far[b][a] = 1
  for (let c = 1; c <= n; c++) {
    for (let a = 1; a <= n; a++) {
      for (let b = 1; b <= n; b++) far[a][b] = Math.min(far[a][b], far[a][c] + far[c][b])
    }
  }
  const walk = (last: number, left: number[]): number => {
    if (left.length === 0) return 0
    return Math.min(...left.map((room) => (last ? far[last][room] : 0) + walk(room, left.filter((other) => other !== room))))
  }
  return String(walk(0, Array.from({ length: n }, (_, i) => i + 1)))
}
