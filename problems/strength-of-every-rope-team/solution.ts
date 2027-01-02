function solve(input: string) {
  const [[n], climbers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const left = new Array<number>(n).fill(-1)
  const right = new Array<number>(n).fill(n)
  const stack: number[] = []
  for (let i = 0; i < n; i++) {
    while (stack.length > 0 && climbers[stack[stack.length - 1]] >= climbers[i]) right[stack.pop() ?? 0] = i
    if (stack.length > 0) left[i] = stack[stack.length - 1]
    stack.push(i)
  }

  const totals = [0n]
  let sum = 0
  let running = 0n
  for (let i = 0; i <= n; i++) {
    running += BigInt(sum)
    totals.push(running)
    sum += climbers[i] ?? 0
  }

  let answer = 0n
  for (let i = 0; i < n; i++) {
    const starts = BigInt(i - left[i])
    const ends = BigInt(right[i] - i)
    const overEnds = totals[right[i] + 1] - totals[i + 1]
    const overStarts = totals[i + 1] - totals[left[i] + 1]
    answer += BigInt(climbers[i]) * (starts * overEnds - ends * overStarts)
  }
  return answer % 1000000007n
}
