function solve(input: string) {
  const [, ...boats] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  boats.sort((one, other) => one[0] - other[0])

  const nearest = (from: number, to: number): number => {
    if (to - from < 2) return Infinity
    const middle = (from + to) >> 1
    const border = boats[middle][0]
    let best = Math.min(nearest(from, middle), nearest(middle, to))

    const strip: number[][] = []
    for (let i = from; i < to; i++) if ((boats[i][0] - border) ** 2 < best) strip.push(boats[i])
    strip.sort((one, other) => one[1] - other[1])
    for (let i = 0; i < strip.length; i++) {
      for (let j = i + 1; j < strip.length; j++) {
        const gap = strip[j][1] - strip[i][1]
        const distance = gap * gap + (strip[j][0] - strip[i][0]) ** 2
        if (gap * gap >= best) break
        best = Math.min(best, distance)
      }
    }
    return best
  }

  return nearest(0, boats.length)
}
