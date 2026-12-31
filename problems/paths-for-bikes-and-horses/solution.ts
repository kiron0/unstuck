function solve(input: string) {
  const [[n, m], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const order = [...paths].sort((a, b) => b[0] - a[0])

  const group = () => {
    const leader = Int32Array.from({ length: n + 1 }, (_, i) => i)
    let parts = n
    const find = (hut: number) => {
      while (leader[hut] !== hut) {
        leader[hut] = leader[leader[hut]]
        hut = leader[hut]
      }
      return hut
    }
    const join = (a: number, b: number) => {
      const first = find(a)
      const second = find(b)
      if (first === second) return false
      leader[first] = second
      parts--
      return true
    }
    return { join, connected: () => parts === 1 }
  }

  const bikes = group()
  const horses = group()
  let closed = m
  for (const [kind, a, b] of order) {
    const forBikes = kind !== 2 && bikes.join(a, b)
    const forHorses = kind !== 1 && horses.join(a, b)
    if (forBikes || forHorses) closed--
  }

  return String(bikes.connected() && horses.connected() ? closed : -1)
}
