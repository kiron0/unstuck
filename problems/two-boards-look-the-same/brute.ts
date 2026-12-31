function solve(input: string) {
  const [[n], buttons] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 200) throw new Error("Too many buttons for this way")
  const press = (from: number, to: number) => buttons.slice(from, to).reduce((lamps, button) => lamps ^ button, 0)
  let ways = 0
  for (let start = 0; start < n; start++) {
    for (let cut = start + 1; cut < n; cut++) {
      const left = press(start, cut)
      for (let end = cut + 1; end <= n; end++) if (left === press(cut, end)) ways++
    }
  }
  return ways
}
