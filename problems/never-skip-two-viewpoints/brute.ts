function solve(input: string) {
  const [[n], scores] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("The trail is too long for this way")
  let stop = [0]
  let skip: number[] = []
  for (const score of scores) {
    const next: number[] = []
    for (let count = 0; count < stop.length; count++) {
      next[count + 1] = Math.max(stop[count] ?? -Infinity, skip[count] ?? -Infinity) + score
    }
    skip = stop
    stop = next
  }
  let best = 0
  for (const sums of [stop, skip]) {
    for (let count = 1; count < sums.length; count++) {
      if (sums[count] > 0) best = Math.max(best, Math.floor((1000 * sums[count]) / count))
    }
  }
  return String(best)
}
