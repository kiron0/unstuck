function solve(input: string) {
  const [first, second, train] = input.trim().split("\n")

  const ways = Array<number>(second.length + 1).fill(0)
  for (let i = 0; i <= first.length; i++) {
    for (let j = 0; j <= second.length; j++) {
      if (i + j === 0) {
        ways[0] = 1
        continue
      }
      const wagon = train[i + j - 1]
      const fromFirst = i && first[i - 1] === wagon ? ways[j] : 0
      const fromSecond = j && second[j - 1] === wagon ? ways[j - 1] : 0
      ways[j] = (fromFirst + fromSecond) % 1000000007
    }
  }

  return ways[second.length]
}
