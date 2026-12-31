function solve(input: string) {
  const [, people, plates] = input.trim().split("\n")

  const waiting: Record<string, number> = { S: 0, N: 0 }
  for (const wish of people) waiting[wish]++

  for (const plate of plates) {
    if (waiting[plate] === 0) break
    waiting[plate]--
  }

  return String(waiting.S + waiting.N)
}
