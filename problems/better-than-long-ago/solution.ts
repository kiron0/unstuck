function solve(input: string) {
  const [[n], lengths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const starts: number[] = []
  for (let day = 0; day < n; day++) {
    if (starts.length === 0 || lengths[day] < lengths[starts[starts.length - 1]]) starts.push(day)
  }

  let best = 0
  for (let day = n - 1; day > best; day--) {
    while (starts.length > 0 && lengths[starts[starts.length - 1]] <= lengths[day]) {
      best = Math.max(best, day - starts.pop()!)
    }
  }

  return String(best)
}
