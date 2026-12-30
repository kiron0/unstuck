function solve(input: string) {
  const [first, second, train] = input.trim().split("\n")
  if (train.length <= 16) {
    const follow = (i: number, j: number): number => {
      if (i + j === train.length) return 1
      let count = 0
      if (first[i] === train[i + j]) count += follow(i + 1, j)
      if (second[j] === train[i + j]) count += follow(i, j + 1)
      return count
    }
    return follow(0, 0)
  }
  if (train.length > 1000) throw new Error("Too many wagons for this way")
  const table = Array.from({ length: first.length + 1 }, () => Array<bigint>(second.length + 1).fill(0n))
  for (let i = first.length; i >= 0; i--) {
    for (let j = second.length; j >= 0; j--) {
      if (i + j === train.length) table[i][j] = 1n
      if (first[i] !== undefined && first[i] === train[i + j]) table[i][j] += table[i + 1][j]
      if (second[j] !== undefined && second[j] === train[i + j]) table[i][j] += table[i][j + 1]
    }
  }
  return table[0][0] % 1000000007n
}
