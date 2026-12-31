function solve(input: string) {
  const [[n, m], ...list] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const wishes: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [rider, horse] of list) wishes[rider].push(horse)

  const horseOf = new Int32Array(n + 1)
  const riderOf = new Int32Array(m + 1)
  const level = new Int32Array(n + 1)
  const at = new Int32Array(n + 1)

  const setLevels = () => {
    level.fill(-1)
    const queue: number[] = []
    for (let rider = 1; rider <= n; rider++) {
      if (horseOf[rider]) continue
      level[rider] = 0
      queue.push(rider)
    }
    for (const rider of queue) {
      for (const horse of wishes[rider]) {
        const other = riderOf[horse]
        if (other === 0 || level[other] >= 0) continue
        level[other] = level[rider] + 1
        queue.push(other)
      }
    }
  }

  const findChain = (start: number) => {
    const chain = [start]
    while (chain.length) {
      const rider = chain[chain.length - 1]
      if (at[rider] === wishes[rider].length) {
        chain.pop()
        continue
      }
      const other = riderOf[wishes[rider][at[rider]++]]
      if (other === 0) {
        for (const changed of chain) {
          horseOf[changed] = wishes[changed][at[changed] - 1]
          riderOf[horseOf[changed]] = changed
        }
        return true
      }
      if (level[other] === level[rider] + 1) chain.push(other)
    }
    return false
  }

  let pairs = 0
  for (let found = 1; found > 0; pairs += found) {
    setLevels()
    at.fill(0)
    found = 0
    for (let rider = 1; rider <= n; rider++) {
      if (level[rider] === 0 && findChain(rider)) found++
    }
  }

  return String(pairs)
}
