function solve(input: string) {
  const [, ...buttons] = input.trim().split(/\s+/).map(Number)

  const kept = Array<number>(30).fill(0)
  let numbers = 1
  for (const button of buttons) {
    let rest = button
    while (rest) {
      const lamp = 31 - Math.clz32(rest)
      if (!kept[lamp]) {
        kept[lamp] = rest
        numbers *= 2
        break
      }
      rest ^= kept[lamp]
    }
  }

  let best = 0
  for (let lamp = 29; lamp >= 0; lamp--) {
    best = Math.max(best, best ^ kept[lamp])
  }

  return `${best} ${numbers}`
}
