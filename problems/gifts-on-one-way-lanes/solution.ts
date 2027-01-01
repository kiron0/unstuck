function solve(input: string) {
  const [[n], gifts, ...lanes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const out: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of lanes) out[a].push(b)

  const order = new Array<number>(n + 1).fill(0)
  const low = new Array<number>(n + 1).fill(0)
  const tried = new Array<number>(n + 1).fill(0)
  const group = new Array<number>(n + 1).fill(-1)
  const best: number[] = []
  const waiting: number[] = []
  let count = 0
  let most = 0

  function close(root: number) {
    const id = best.length
    const members: number[] = []
    let square = 0
    while (square !== root) {
      square = waiting.pop()!
      group[square] = id
      members.push(square)
    }

    let sum = 0
    let ahead = 0
    for (const member of members) {
      sum += gifts[member - 1]
      for (const other of out[member]) {
        if (group[other] === id) continue
        ahead = Math.max(ahead, best[group[other]])
      }
    }
    best.push(sum + ahead)
    most = Math.max(most, sum + ahead)
  }

  for (let start = 1; start <= n; start++) {
    if (order[start] > 0) continue
    const path = [start]
    while (path.length > 0) {
      const square = path[path.length - 1]
      if (order[square] === 0) {
        order[square] = low[square] = ++count
        waiting.push(square)
      }
      if (tried[square] < out[square].length) {
        const other = out[square][tried[square]++]
        if (order[other] === 0) path.push(other)
        else if (group[other] < 0) low[square] = Math.min(low[square], order[other])
        continue
      }
      path.pop()
      if (low[square] === order[square]) close(square)
      if (path.length > 0) {
        const before = path[path.length - 1]
        low[before] = Math.min(low[before], low[square])
      }
    }
  }

  return String(most)
}
