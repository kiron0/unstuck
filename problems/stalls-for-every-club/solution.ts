function solve(input: string) {
  const [[n, m, k], days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m * k > n) return -1

  function enough(today: number) {
    let clubs = 0
    let run = 0
    for (const day of days) {
      if (day <= today) run++
      else run = 0
      if (run === k) {
        clubs++
        run = 0
      }
    }
    return clubs >= m
  }

  const sorted = [...days].sort((a, b) => a - b)
  let low = 0
  let high = n - 1
  while (low < high) {
    const middle = (low + high) >> 1
    if (enough(sorted[middle])) high = middle
    else low = middle + 1
  }
  return sorted[low]
}
