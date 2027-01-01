function solve(input: string) {
  const [[n], lengths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let swaps = 0
  for (let place = 0; place < n; place++) {
    const from = lengths.findIndex((length, i) => i >= place && length <= place)
    if (from < 0) return -1
    swaps += from - place
    lengths.splice(place, 0, ...lengths.splice(from, 1))
  }
  return swaps
}
