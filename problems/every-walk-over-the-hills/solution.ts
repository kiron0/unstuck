function solve(input: string) {
  const [n, top] = input.trim().split(" ").map(Number)
  const walks: string[] = []

  function go(walk: string, ups: number, height: number) {
    if (walk.length === 2 * n) {
      walks.push(walk)
      return
    }
    if (height > 0) go(walk + "d", ups, height - 1)
    if (ups < n && height < top) go(walk + "u", ups + 1, height + 1)
  }

  go("", 0, 0)
  return walks.join("\n")
}
