function solve(input: string) {
  const word = input.trim()
  const n = word.length
  if (n > 60) throw new Error("Too many pairs for this way")
  let best = ""
  for (let front = 0; front <= n; front++) {
    for (let back = 0; front + back <= n; back++) {
      const rest = word.slice(0, front) + word.slice(n - back)
      if (rest !== [...rest].reverse().join("")) continue
      if (rest.length > best.length || (rest.length === best.length && rest < best)) best = rest
    }
  }
  return best
}
