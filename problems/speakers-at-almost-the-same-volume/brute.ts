function solve(input: string) {
  const [, volumes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const options = volumes.map((volume) => {
    const list = [volume]
    for (const value of list) {
      const next = value % 2 ? 2 * value : value / 2
      if (!list.includes(next)) list.push(next)
    }
    return list
  })
  if (options.reduce((product, list) => product * list.length, 1) > 400000) throw new Error("Too many choices for this way")
  let best = Infinity
  function choose(i: number, low: number, high: number) {
    if (i === options.length) best = Math.min(best, high - low)
    else for (const value of options[i]) choose(i + 1, Math.min(low, value), Math.max(high, value))
  }
  choose(0, Infinity, 0)
  return best
}
