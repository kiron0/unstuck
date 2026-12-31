function solve(input: string) {
  const [[n], lengths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 5000) throw new Error("Too many days for this way")
  let best = 0
  for (let early = 0; early < n; early++) {
    for (let late = early + 1; late < n; late++) {
      if (lengths[late] >= lengths[early]) best = Math.max(best, late - early)
    }
  }
  return String(best)
}
