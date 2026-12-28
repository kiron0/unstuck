function solve(input: string) {
  const [n, w, ...people] = input.trim().split(/\s+/).map(Number)
  people.sort((one, other) => one - other)

  let light = 0
  let heavy = n - 1
  let pairs = 0
  while (light < heavy) {
    if (people[light] + people[heavy] > w) {
      heavy--
    } else {
      pairs += heavy - light
      light++
    }
  }

  return pairs
}
