function solve(input: string) {
  const [[n], ...places] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 60) throw new Error("Too many places for this way")
  const good = (place: number, low: number, high: number): boolean => {
    if (!place) return true
    const [number, left, right] = places[place - 1]
    return number > low && number < high && good(left, low, number) && good(right, number, high)
  }
  for (const one of places) {
    for (const other of places) {
      if (one[0] >= other[0]) continue
      const swap = () => ([one[0], other[0]] = [other[0], one[0]])
      swap()
      const works = good(1, 0, Infinity)
      swap()
      if (works) return `${one[0]} ${other[0]}`
    }
  }
  return "none"
}
