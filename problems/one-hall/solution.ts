function solve(input: string) {
  const [[n], ...requests] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  requests.sort((one, other) => one[1] - other[1])

  const best = [0]
  for (let i = 0; i < n; i++) {
    const [first, , fee] = requests[i]
    let low = 0
    let high = i
    while (low < high) {
      const middle = (low + high) >> 1
      if (requests[middle][1] < first) low = middle + 1
      else high = middle
    }
    best.push(Math.max(best[i], best[low] + fee))
  }

  return best[n]
}
