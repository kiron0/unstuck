function solve(input: string) {
  const [n, w, ...people] = input.trim().split(/\s+/).map(Number)
  let pairs = 0
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) if (people[i] + people[j] <= w) pairs++
  }
  return pairs
}
