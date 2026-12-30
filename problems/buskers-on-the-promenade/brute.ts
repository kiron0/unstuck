function solve(input: string) {
  const [n, k, ...places] = input.trim().split(/\s+/).map(Number)
  if (n > 14) throw new Error("Too many places for this way")
  places.sort((one, other) => one - other)
  let best = 0
  let chosen: number[] = []
  const search = (from: number, list: number[], closest: number) => {
    if (list.length === k) {
      if (closest > best) [best, chosen] = [closest, list]
      return
    }
    for (let i = from; i < n; i++) {
      const gap = list.length ? places[i] - list[list.length - 1] : Infinity
      search(i + 1, [...list, places[i]], Math.min(closest, gap))
    }
  }
  search(0, [], Infinity)
  return `${best}\n${chosen.join(" ")}`
}
