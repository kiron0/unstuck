function solve(input: string) {
  const [[n, size], sacks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many sacks for this way")
  const all = sacks.reduce((sum, apples) => sum + apples, 0)
  if (all % size === 0) return "0"
  let shortest = n
  for (let from = 0; from < n; from++) {
    let gone = 0
    for (let to = from; to < n; to++) {
      gone += sacks[to]
      if ((all - gone) % size === 0) shortest = Math.min(shortest, to - from + 1)
    }
  }
  return String(shortest === n ? -1 : shortest)
}
