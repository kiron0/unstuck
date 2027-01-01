function solve(input: string) {
  const [[n, money], ...things] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const bound = Math.min(...things.slice(0, 50).map(([need, stock, price]) => (stock + money / price) / need))
  if (n > 50 || bound > 20000) throw new Error("Too many pots for this way")
  const stocks = things.map(([, stock]) => stock)
  let left = money
  for (let pots = 0; ; pots++) {
    things.forEach(([need, , price], i) => {
      for (let piece = 0; piece < need; piece++) {
        if (stocks[i] > 0) stocks[i]--
        else left -= price
      }
    })
    if (left < 0) return pots
  }
}
