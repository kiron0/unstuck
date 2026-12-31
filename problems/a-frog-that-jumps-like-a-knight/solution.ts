const mod = 1000000007
const jumps = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]

function solve(input: string) {
  const [[n, k], [r, c]] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let ways = new Array<number>(n * n).fill(0)
  ways[(r - 1) * n + c - 1] = 1
  for (let jump = 0; jump < k; jump++) {
    const next = new Array<number>(n * n).fill(0)
    for (let leaf = 0; leaf < n * n; leaf++) {
      if (ways[leaf] === 0) continue
      for (const [down, right] of jumps) {
        const row = Math.floor(leaf / n) + down
        const column = (leaf % n) + right
        if (row < 0 || row >= n || column < 0 || column >= n) continue
        const goal = row * n + column
        next[goal] = (next[goal] + ways[leaf]) % mod
      }
    }
    ways = next
  }

  return String(ways.reduce((sum, count) => (sum + count) % mod, 0))
}
