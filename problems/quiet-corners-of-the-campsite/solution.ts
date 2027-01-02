function solve(input: string) {
  const [[, p], ...ranges] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const tents = new Array<number>(p + 1).fill(0)
  const home: number[] = []

  ranges.forEach((_, newTent) => {
    const comesFrom = new Map<number, number>()
    const order: number[] = []
    function open(tent: number) {
      const [from, to] = ranges[tent]
      for (let place = from; place <= to; place++) {
        if (comesFrom.has(place)) continue
        comesFrom.set(place, tent)
        order.push(place)
      }
    }

    open(newTent)
    for (const place of order) {
      const movers = home.flatMap((other, tent) => (other === place ? [tent] : []))
      movers.forEach(open)
    }
    let place = order.reduce((best, other) => (tents[other] < tents[best] ? other : best))
    tents[place]++
    for (let tent = comesFrom.get(place)!; ; tent = comesFrom.get(place)!) {
      const before = home[tent]
      home[tent] = place
      if (tent === newTent) break
      place = before
    }
  })

  return tents.reduce((noise, count) => noise + count * count, 0)
}
