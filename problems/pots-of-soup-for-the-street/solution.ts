function solve(input: string) {
  const [[, money], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const things = lines.map(([need, stock, price]) => ({ need, stock, price }))

  function works(pots: number) {
    let left = money
    for (const thing of things) {
      const missing = Math.max(0, thing.need * pots - thing.stock)
      if (missing > Math.floor(left / thing.price)) return false
      left -= missing * thing.price
    }
    return true
  }

  let low = 0
  let high = Infinity
  for (const { need, stock, price } of things) {
    const pieces = stock + Math.floor(money / price)
    high = Math.min(high, Math.floor(pieces / need))
  }

  while (low < high) {
    const middle = Math.ceil((low + high) / 2)
    if (works(middle)) low = middle
    else high = middle - 1
  }

  return low
}
