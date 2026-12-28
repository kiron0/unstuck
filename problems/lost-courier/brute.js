function solve(input) {
  const [n, ...notes] = input.trim().split(/\s+/).map(Number)
  const order = []
  let house = 1
  while (house !== 0 && !order.includes(house)) {
    order.push(house)
    house = notes[house - 1]
  }
  if (house === 0) return -1
  return `${house} ${order.length - order.indexOf(house)}`
}
