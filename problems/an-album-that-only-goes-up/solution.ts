function solve(input: string) {
  const [[n], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const mod = 1000000007
  const ranks = new Map([...new Set(heights)].sort((a, b) => a - b).map((height, i) => [height, i + 1]))
  const tree = new Array<number>(n + 1).fill(0)

  function sumUpTo(rank: number) {
    let sum = 0
    for (let i = rank; i > 0; i -= i & -i) sum += tree[i]
    return sum
  }

  function add(rank: number, amount: number) {
    for (let i = rank; i <= n; i += i & -i) tree[i] = (tree[i] + amount) % mod
  }

  let total = 0
  for (const height of heights) {
    const rank = ranks.get(height)!
    const ending = (1 + sumUpTo(rank - 1)) % mod
    add(rank, ending)
    total = (total + ending) % mod
  }
  return total
}
