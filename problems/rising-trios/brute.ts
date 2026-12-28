function solve(input: string) {
  const [n, ...speeds] = input.trim().split(/\s+/).map(Number)
  let trios = 0
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      for (let k = j + 1; k < n; k++) {
        if (speeds[i] < speeds[j] && speeds[j] < speeds[k]) trios++
      }
    }
  }
  return trios
}
