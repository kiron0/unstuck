function solve(input: string) {
  const [n, top] = input.trim().split(" ").map(Number)
  if (n > 7) throw new Error("Too many walks for this way")
  const walks: string[] = []
  for (let code = 0; code < 4 ** n; code++) {
    let height = 0
    let fine = true
    let walk = ""
    for (let step = 2 * n - 1; step >= 0; step--) {
      const up = (code >> step) & 1
      walk += up ? "u" : "d"
      height += up ? 1 : -1
      if (height < 0 || height > top) fine = false
    }
    if (fine && height === 0) walks.push(walk)
  }
  return walks.join("\n")
}
