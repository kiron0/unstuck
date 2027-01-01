const PRIME = 1000000007

function solve(input: string) {
  const [, ...signs] = input.trim().split("\n")
  const name = signs.pop()!
  const ways = new Array<number>(name.length + 1).fill(0)
  ways[0] = 1
  for (let column = 0; column < signs[0].length; column++) {
    const counts = new Map<string, number>()
    for (const sign of signs) counts.set(sign[column], (counts.get(sign[column]) ?? 0) + 1)
    for (let i = name.length; i > 0; i--) {
      const choices = counts.get(name[i - 1]) ?? 0
      ways[i] = (ways[i] + ways[i - 1] * choices) % PRIME
    }
  }
  return ways[name.length]
}
