function solve(input: string) {
  const [n, k, ...places] = input.trim().split(/\s+/).map(Number)
  places.sort((one, other) => one - other)

  const choose = (distance: number) => {
    const chosen = [places[0]]
    for (const place of places) {
      if (place - chosen[chosen.length - 1] >= distance) chosen.push(place)
    }
    return chosen
  }

  let low = 1
  let high = Math.floor((places[n - 1] - places[0]) / (k - 1))
  while (low < high) {
    const middle = Math.ceil((low + high) / 2)
    if (choose(middle).length >= k) low = middle
    else high = middle - 1
  }

  return `${low}\n${choose(low).slice(0, k).join(" ")}`
}
