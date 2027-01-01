const days = 200000

function solve(input: string) {
  const [[n, k], ...stretches] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const change = new Int32Array(days + 2)
  for (const [from, to] of stretches.slice(0, n)) {
    change[from]++
    change[to + 1]--
  }

  const good = new Int32Array(days + 1)
  let friends = 0
  for (let day = 1; day <= days; day++) {
    friends += change[day]
    good[day] = good[day - 1] + (friends >= k ? 1 : 0)
  }

  return stretches
    .slice(n)
    .map(([from, to]) => good[to] - good[from - 1])
    .join("\n")
}
