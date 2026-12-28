function solve(input: string) {
  const [n, m, ...data] = input.trim().split(/\s+/).map(Number)
  const friends: number[][] = Array.from({ length: n }, () => [])
  for (let i = n; i < n + 2 * m; i += 2) friends[data[i] - 1].push(data[i + 1] - 1)

  const visit = new Int32Array(n)
  const back = new Int32Array(n)
  const done = new Int32Array(n)
  const group = new Int32Array(n).fill(-1)
  const cheapest: number[] = []
  const open: number[] = []
  let visits = 0

  for (let first = 0; first < n; first++) {
    if (visit[first]) continue
    const path = [first]
    while (path.length) {
      const person = path[path.length - 1]
      if (!visit[person]) {
        visit[person] = back[person] = ++visits
        open.push(person)
      }
      if (done[person] < friends[person].length) {
        const friend = friends[person][done[person]++]
        if (!visit[friend]) path.push(friend)
        else if (group[friend] < 0) back[person] = Math.min(back[person], visit[friend])
        continue
      }
      path.pop()
      if (path.length) {
        const caller = path[path.length - 1]
        back[caller] = Math.min(back[caller], back[person])
      }
      if (back[person] < visit[person]) continue
      let cost = Infinity
      while (group[person] < 0) {
        const member = open.pop()!
        group[member] = cheapest.length
        cost = Math.min(cost, data[member])
      }
      cheapest.push(cost)
    }
  }

  const hears = new Uint8Array(cheapest.length)
  for (let person = 0; person < n; person++) {
    for (const friend of friends[person]) {
      if (group[friend] !== group[person]) hears[group[friend]] = 1
    }
  }

  return cheapest.reduce((total, cost, i) => (hears[i] ? total : total + cost), 0)
}
