function solve(input: string) {
  const [[n], batteries] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  function possible(minutes: number) {
    let usable = 0
    for (const battery of batteries) {
      usable += Math.min(battery, minutes)
    }
    return usable >= n * minutes
  }

  let low = 0
  let high = Math.floor(batteries.reduce((sum, battery) => sum + battery, 0) / n)
  while (low < high) {
    const middle = Math.floor((low + high + 1) / 2)
    if (possible(middle)) low = middle
    else high = middle - 1
  }
  return low
}
