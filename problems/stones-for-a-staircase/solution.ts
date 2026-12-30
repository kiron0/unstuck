function solve(input: string) {
  const [, piles] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const bends: number[] = []

  const add = (value: number) => {
    let at = bends.length
    while (at) {
      const above = (at - 1) >> 1
      if (bends[above] >= value) break
      bends[at] = bends[above]
      at = above
    }
    bends[at] = value
  }

  const pop = () => {
    const top = bends[0]
    const value = bends.pop()!
    const size = bends.length
    let at = 0
    while (2 * at + 1 < size) {
      let below = 2 * at + 1
      if (below + 1 < size && bends[below + 1] > bends[below]) below++
      if (bends[below] <= value) break
      bends[at] = bends[below]
      at = below
    }
    if (size) bends[at] = value
    return top
  }

  let cost = 0
  piles.forEach((pile, i) => {
    const goal = pile - i
    add(goal)
    add(goal)
    cost += pop() - goal
  })

  return cost
}
