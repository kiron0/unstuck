function solve(input: string) {
  const [[n], ...places] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const open = new Int32Array(n)
  let size = 0
  let place = 1
  let before = 0
  let larger = 0
  let smaller = 0

  while (place || size) {
    while (place) {
      open[size++] = place
      place = places[place - 1][1]
    }
    const [number, , right] = places[open[--size] - 1]
    if (before > number) {
      larger ||= before
      smaller = number
    }
    before = number
    place = right
  }

  return `${smaller} ${larger}`
}
