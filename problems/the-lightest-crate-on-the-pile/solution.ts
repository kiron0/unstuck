function solve(input: string) {
  const [, ...lines] = input.trim().split("\n")
  const pile: number[] = []
  const lows: number[] = []
  const answers: (number | string)[] = []

  for (const line of lines) {
    if (line === "ask") answers.push(lows.length ? lows[lows.length - 1] : "none")
    else if (line === "take") {
      if (pile.pop() === lows[lows.length - 1]) lows.pop()
    } else {
      const weight = Number(line.slice(4))
      pile.push(weight)
      if (!lows.length || weight <= lows[lows.length - 1]) lows.push(weight)
    }
  }

  return answers.join("\n")
}
