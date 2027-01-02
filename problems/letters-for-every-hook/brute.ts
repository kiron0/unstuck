function solve(input: string) {
  const [, word, ...hooks] = input.trim().split("\n")
  if (hooks.length > 8) throw new Error("Too many orders for this way")
  function go(start: string, rest: string[]): string | null {
    if (rest.length === 0) return start
    for (const letter of new Set(rest)) {
      if (!hooks[start.length].includes(letter)) continue
      const others = [...rest]
      others.splice(rest.indexOf(letter), 1)
      const full = go(start + letter, others)
      if (full !== null) return full
    }
    return null
  }
  return go("", [...word].sort()) ?? "impossible"
}
