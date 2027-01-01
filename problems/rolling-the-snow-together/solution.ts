function solve(input: string) {
  const [[n], heaps] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const totals = [heaps[0]]
  for (let i = 1; i < n; i++) totals.push(totals[i - 1] + heaps[i])

  let lead = totals[n - 1]
  for (let end = n - 2; end > 0; end--) {
    lead = Math.max(lead, totals[end] - lead)
  }

  return String(lead)
}
