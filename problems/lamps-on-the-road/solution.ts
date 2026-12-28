function solve(input: string) {
  const [n, k, ...positions] = input.trim().split(/\s+/).map(Number)
  const houses = Float64Array.from(positions).sort()

  const enough = (reach: number) => {
    let lamps = 0
    let lit = -1
    for (const house of houses) {
      if (house > lit) {
        lamps++
        lit = house + 2 * reach
      }
    }
    return lamps <= k
  }

  let low = 0
  let high = 1e9
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (enough(middle)) high = middle
    else low = middle + 1
  }

  return low
}
