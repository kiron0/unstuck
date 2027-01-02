function solve(input: string) {
  const [[n, budget], power, hourly] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const line: number[] = []
  let front = 0
  let left = 0
  let sum = 0
  let best = 0

  function tooExpensive(right: number) {
    if (left > right) return false
    const generator = power[line[front]]
    return generator + (right - left + 1) * sum > budget
  }

  for (let right = 0; right < n; right++) {
    while (line.length > front && power[line[line.length - 1]] <= power[right]) line.pop()
    line.push(right)
    sum += hourly[right]
    while (tooExpensive(right)) {
      if (line[front] === left) front++
      sum -= hourly[left++]
    }
    best = Math.max(best, right - left + 1)
  }
  return best
}
