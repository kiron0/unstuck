function solve(input: string) {
  const [[n], weights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const sorted = [...new Set(weights)].sort((a, b) => a - b)
  const ranks = new Map(sorted.map((weight, i) => [weight, i + 1]))
  const tree = new Int32Array(sorted.length + 1)

  function add(rank: number) {
    for (let i = rank; i < tree.length; i += i & -i) tree[i]++
  }

  function countUpTo(rank: number) {
    let sum = 0
    for (let i = rank; i > 0; i -= i & -i) sum += tree[i]
    return sum
  }

  const answers = new Int32Array(n)
  for (let i = n - 1; i >= 0; i--) {
    const rank = ranks.get(weights[i])!
    answers[i] = countUpTo(rank - 1)
    add(rank)
  }

  return answers.join(" ")
}
