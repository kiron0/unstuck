class Network {
  to: number[] = []
  room: number[] = []
  links: number[][]
  level: number[] = []
  at: number[] = []

  constructor(size: number) {
    this.links = Array.from({ length: size }, () => [])
  }

  link(a: number, b: number, room: number) {
    this.links[a].push(this.to.length)
    this.links[b].push(this.to.length + 1)
    this.to.push(b, a)
    this.room.push(room, 0)
  }

  reach(source: number) {
    this.level = this.links.map(() => -1)
    this.level[source] = 0
    const list = [source]
    for (const point of list) {
      for (const id of this.links[point]) {
        if (this.room[id] === 0 || this.level[this.to[id]] >= 0) continue
        this.level[this.to[id]] = this.level[point] + 1
        list.push(this.to[id])
      }
    }
  }

  send(point: number, sink: number, amount: number): number {
    if (point === sink) return amount
    for (; this.at[point] < this.links[point].length; this.at[point]++) {
      const id = this.links[point][this.at[point]]
      if (this.room[id] === 0 || this.level[this.to[id]] !== this.level[point] + 1) continue
      const sent = this.send(this.to[id], sink, Math.min(amount, this.room[id]))
      if (sent === 0) continue
      this.room[id] -= sent
      this.room[id ^ 1] += sent
      return sent
    }
    return 0
  }

  flow(source: number, sink: number) {
    let total = 0
    for (this.reach(source); this.level[sink] >= 0; this.reach(source)) {
      this.at = this.links.map(() => 0)
      for (let sent = this.send(source, sink, Infinity); sent > 0; sent = this.send(source, sink, Infinity)) total += sent
    }
    return total
  }
}

function divisor(a: number, b: number): number {
  return b === 0 ? a : divisor(b, a % b)
}

function solve(input: string) {
  const [[n, m], ...friends] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let pairs = m
  let people = n

  for (;;) {
    const sink = n + m + 1
    const network = new Network(sink + 1)
    for (let person = 1; person <= n; person++) network.link(person, sink, pairs)
    friends.forEach(([a, b], i) => {
      network.link(0, n + 1 + i, people)
      network.link(n + 1 + i, a, Infinity)
      network.link(n + 1 + i, b, Infinity)
    })
    if (network.flow(0, sink) === people * m) break

    const inside = (person: number) => network.level[person] >= 0
    let gain = 0
    for (const [a, b] of friends) {
      if (inside(a) && inside(b)) gain++
    }
    pairs = gain
    people = network.level.slice(1, n + 1).filter((level) => level >= 0).length
  }

  const shared = divisor(pairs, people)
  return `${pairs / shared} ${people / shared}`
}
