function solve(input: string) {
  const [n, d, ...hours] = input.trim().split(/\s+/).map(Number)
  const warm = new Int32Array(n)
  const cold = new Int32Array(n)
  let [warmFront, warmBack, coldFront, coldBack] = [0, 0, 0, 0]

  let start = 0
  let longest = 0
  let from = 0
  for (let hour = 0; hour < n; hour++) {
    while (warmBack > warmFront && hours[warm[warmBack - 1]] <= hours[hour]) warmBack--
    warm[warmBack++] = hour
    while (coldBack > coldFront && hours[cold[coldBack - 1]] >= hours[hour]) coldBack--
    cold[coldBack++] = hour

    while (hours[warm[warmFront]] - hours[cold[coldFront]] > d) {
      start++
      if (warm[warmFront] < start) warmFront++
      if (cold[coldFront] < start) coldFront++
    }
    if (hour - start + 1 > longest) {
      longest = hour - start + 1
      from = start
    }
  }

  return `${longest} ${from + 1}`
}
