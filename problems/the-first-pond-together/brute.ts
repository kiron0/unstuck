function solve(input: string) {
  const [n, a, b, ...ponds] = input.trim().split(/\s+/).map(Number)
  if (n > 3000) throw new Error("Too many ponds for this way")
  for (let first = a; first; first = ponds[first - 1]) {
    for (let second = b; second; second = ponds[second - 1]) {
      if (first !== second) continue
      let left = 0
      for (let pond = first; pond; pond = ponds[pond - 1]) left++
      return `${first} ${left}`
    }
  }
  return "none"
}
