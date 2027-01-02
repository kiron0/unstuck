function solve(input: string) {
  const [[n], climbers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1200) throw new Error("Too many teams for this way")
  let answer = 0n
  for (let first = 0; first < n; first++) {
    let sum = 0
    let weakest = Infinity
    for (let last = first; last < n; last++) {
      sum += climbers[last]
      weakest = Math.min(weakest, climbers[last])
      answer += BigInt(sum) * BigInt(weakest)
    }
  }
  return answer % 1000000007n
}
