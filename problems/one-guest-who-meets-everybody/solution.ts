function countBelow(times: number[], limit: number) {
  let low = 0
  let high = times.length
  while (low < high) {
    const middle = (low + high) >> 1
    if (times[middle] < limit) low = middle + 1
    else high = middle
  }
  return low
}

function solve(input: string) {
  const [[n], ...stays] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const coming = stays.map(([from]) => from).sort((a, b) => a - b)
  const leaving = stays.map(([, to]) => to).sort((a, b) => a - b)
  return stays.reduce((best, [from, to]) => {
    const early = countBelow(leaving, from)
    const late = n - countBelow(coming, to + 1)
    return Math.min(best, early + late)
  }, n)
}
