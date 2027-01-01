function solve(input: string) {
  const [[n, a, b], days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const total = [0]
  for (const minutes of days) total.push(total[total.length - 1] + minutes)

  function plan(first: number, second: number) {
    let before = 0
    let most = 0
    for (let end = first + second; end <= n; end++) {
      const start = end - second
      before = Math.max(before, total[start] - total[start - first])
      most = Math.max(most, before + total[end] - total[start])
    }
    return most
  }

  return String(Math.max(plan(a, b), plan(b, a)))
}
