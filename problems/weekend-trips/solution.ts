function solve(input: string) {
  const [n, m, k, ...prices] = input.trim().split(/\s+/).map(Number)
  const trains = prices.slice(0, n).sort((one, other) => one - other)
  const hotels = prices.slice(n).sort((one, other) => one - other)

  const tripsUpTo = (price: number) => {
    let trips = 0
    let fit = m
    for (const train of trains) {
      while (fit > 0 && train + hotels[fit - 1] > price) fit--
      trips += fit
    }
    return trips
  }

  let low = trains[0] + hotels[0]
  let high = trains[n - 1] + hotels[m - 1]
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (tripsUpTo(middle) >= k) high = middle
    else low = middle + 1
  }

  return low
}
