function solve(input: string) {
  const [[n], ...bowls] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const states = bowls.reduce((product, [nuts]) => product * (nuts + 1), 1)
  if (states > 20000) throw new Error("Too many nuts for this way")
  const known = new Map<string, number[]>()
  const move = (left: number[]): number[] => {
    const key = left.join(" ")
    if (known.has(key)) return known.get(key)!
    let result = [0, 0]
    for (let i = 0; i < n && result[0] === 0; i++) {
      for (let take = 1; take <= Math.min(left[i], bowls[i][1]); take++) {
        if (move(left.with(i, left[i] - take))[0] === 0) {
          result = [i + 1, take]
          break
        }
      }
    }
    known.set(key, result)
    return result
  }
  return move(bowls.map(([nuts]) => nuts)).join(" ")
}
