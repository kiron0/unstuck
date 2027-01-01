function solve(input: string) {
  const [, text] = input.trim().split("\n")
  if (text.length > 26) throw new Error("The banner is too long for this way")
  const most = (rest: string): number => {
    if (rest === "") return 0
    let best = 1
    for (let size = 1; 2 * size <= rest.length; size++) {
      if (rest.slice(0, size) !== rest.slice(rest.length - size)) continue
      best = Math.max(best, 2 + most(rest.slice(size, rest.length - size)))
    }
    return best
  }
  return String(most(text))
}
