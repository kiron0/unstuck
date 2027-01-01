function solve(input: string) {
  const [[, waffles], irons] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  function baked(time: number) {
    let sum = 0
    for (const seconds of irons) {
      sum += Math.floor(time / seconds)
      if (sum >= waffles) break
    }
    return sum
  }

  let low = 0
  let high = waffles * irons.reduce((a, b) => Math.min(a, b))
  while (high - low > 1) {
    const middle = Math.floor((low + high) / 2)
    if (baked(middle) >= waffles) high = middle
    else low = middle
  }

  return String(high)
}
