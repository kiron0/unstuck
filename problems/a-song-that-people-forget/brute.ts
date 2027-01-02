function solve(input: string) {
  const [n, wait, keep] = input.trim().split(" ").map(Number)
  if (n > 1500) throw new Error("Too many days for this way")
  const learned = [1n]
  for (let day = 1; day < n; day++) {
    let sum = 0n
    learned.forEach((count, start) => {
      if (day - start >= wait && day - start < keep) sum += count
    })
    learned.push(sum)
  }
  let answer = 0n
  learned.forEach((count, start) => {
    if (n - 1 - start < keep) answer += count
  })
  return answer % 1000000007n
}
