function solve(input: string) {
  const rows = ["abcdef", "ghijkl", "mnopqr", "stuvwx", "yz"]
  const word = input.trim()
  if (word.length > 12) throw new Error("Too many ways for this way")
  const places = [...word].map((letter) => {
    const row = rows.findIndex((text) => text.includes(letter))
    return [row, rows[row].indexOf(letter)]
  })

  function cost(finger: number[]) {
    return finger.reduce((sum, place, i) => {
      if (i === 0) return 0
      const [a, b] = [places[finger[i - 1]], places[place]]
      return sum + Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1])
    }, 0)
  }

  let best = Infinity
  for (let set = 0; set < 2 ** word.length; set++) {
    const all = places.map((_, i) => i)
    const left = all.filter((i) => (set >> i) & 1)
    const right = all.filter((i) => !((set >> i) & 1))
    best = Math.min(best, cost(left) + cost(right))
  }
  return best
}
