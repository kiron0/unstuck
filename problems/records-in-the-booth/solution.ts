function solve(input: string) {
  const [, k, ...wishes] = input.trim().split(/\s+/).map(Number)

  const last = new Map<number, number>()
  const played = new Map<number, number>()
  const groups: number[][] = [[]]
  const fronts = [0]

  const oldest = (count: number) => {
    const group = groups[count]
    while (fronts[count] < group.length) {
      const wish = group[fronts[count]]
      if (last.get(wishes[wish]) === wish) return wishes[wish]
      fronts[count]++
    }
    return 0
  }

  const answers = wishes.map((record, wish) => {
    let leaving = 0
    if (!last.has(record) && last.size === k) {
      for (let count = 1; !leaving; count++) leaving = oldest(count)
      last.delete(leaving)
    }

    const count = last.has(record) ? played.get(record)! + 1 : 1
    played.set(record, count)
    last.set(record, wish)
    if (count === groups.length) {
      groups.push([])
      fronts.push(0)
    }
    groups[count].push(wish)
    return leaving
  })

  return answers.join(" ")
}
