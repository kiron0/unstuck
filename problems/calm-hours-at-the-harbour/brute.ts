function solve(input: string) {
  const [n, lo, hi, ...changes] = input.trim().split(/\s+/).map(Number)
  if (n > 5000) throw new Error("Too many hours for this way")
  let stretches = 0
  for (let from = 0; from < n; from++) {
    let sum = 0
    for (let to = from; to < n; to++) {
      sum += changes[to]
      if (sum >= lo && sum <= hi) stretches++
    }
  }
  return stretches
}
