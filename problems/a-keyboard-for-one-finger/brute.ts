function solve(input: string) {
  const [first, word] = input.trim().split("\n")
  const k = Number(first)
  if (k > 6 || word.length > 2000) throw new Error("Too many orders for this way")
  let best = Infinity
  function go(order: string) {
    if (order.length < k) {
      for (const letter of "abcdef".slice(0, k)) if (!order.includes(letter)) go(order + letter)
      return
    }
    let way = 0
    for (let i = 1; i < word.length; i++) way += Math.abs(order.indexOf(word[i]) - order.indexOf(word[i - 1]))
    best = Math.min(best, way)
  }
  go("")
  return best
}
