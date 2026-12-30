function solve(input: string) {
  const [[n], wins, ...games] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const canWin = (team: number) => {
    const best = wins[team] + games[team].reduce((sum, count) => sum + count, 0)
    if (wins.some((count) => count > best)) return false

    const start = n
    const end = n + 1
    const network = new Network(n + 2)
    let open = 0
    for (let one = 0; one < n; one++) {
      if (one === team) continue
      network.connect(one, end, best - wins[one])
      for (let other = 0; other < one; other++) {
        if (other === team || !games[one][other]) continue
        const pair = network.add()
        network.connect(start, pair, games[one][other])
        network.connect(pair, one, Infinity)
        network.connect(pair, other, Infinity)
        open += games[one][other]
      }
    }
    return network.flow(start, end) === open
  }

  const teams = wins.flatMap((_, team) => (canWin(team) ? [team + 1] : []))
  return `${teams.length}\n${teams.join(" ")}`
}

class Network {
  leaving: number[][]
  target: number[] = []
  room: number[] = []

  constructor(size: number) {
    this.leaving = Array.from({ length: size }, () => [])
  }

  add() {
    return this.leaving.push([]) - 1
  }

  connect(from: number, to: number, limit: number) {
    this.leaving[from].push(this.target.length)
    this.leaving[to].push(this.target.length + 1)
    this.target.push(to, from)
    this.room.push(limit, 0)
  }

  flow(start: number, end: number) {
    let total = 0
    for (;;) {
      const used = Array<number>(this.leaving.length).fill(-1)
      const queue = [start]
      for (const place of queue) {
        for (const edge of this.leaving[place]) {
          const next = this.target[edge]
          if (!this.room[edge] || next === start || used[next] >= 0) continue
          used[next] = edge
          queue.push(next)
        }
      }
      if (used[end] < 0) return total

      const way: number[] = []
      for (let place = end; place !== start; place = this.target[used[place] ^ 1]) way.push(used[place])
      const push = Math.min(...way.map((edge) => this.room[edge]))
      for (const edge of way) {
        this.room[edge] -= push
        this.room[edge ^ 1] += push
      }
      total += push
    }
  }
}
