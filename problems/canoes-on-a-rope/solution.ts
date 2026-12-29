function solve(input: string) {
  const [, k, first, ...ropes] = input.trim().split(/\s+/).map(Number)
  const behind = [first, ...ropes]
  const answer = () => `${behind[0]}\n${behind.slice(1).join(" ")}`

  let before = 0
  while (true) {
    let end = before
    for (let i = 0; i < k; i++) {
      end = behind[end]
      if (!end) return answer()
    }

    const start = behind[before]
    const rest = behind[end]
    let front = rest
    let canoe = start
    while (canoe !== rest) {
      const next = behind[canoe]
      behind[canoe] = front
      front = canoe
      canoe = next
    }
    behind[before] = end
    before = start
  }
}
