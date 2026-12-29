function solve(input: string) {
  const [, ...callers] = input.trim().split(/\s+/).map(Number)

  const calls = new Map<number, number>()
  const line: number[] = []
  let front = 0
  const answers = callers.map((caller) => {
    const before = calls.get(caller) ?? 0
    calls.set(caller, before + 1)
    if (before === 0) line.push(caller)
    while (calls.get(line[front])! > 1) front++
    return line[front] ?? 0
  })

  return answers.join("\n")
}
