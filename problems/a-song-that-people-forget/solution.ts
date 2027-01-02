function solve(input: string) {
  const [n, wait, keep] = input.trim().split(" ").map(Number)
  const mod = 1000000007
  const learned = [0, 1]
  let teachers = 0
  for (let day = 2; day <= n; day++) {
    const joining = day > wait ? learned[day - wait] : 0
    const leaving = day > keep ? learned[day - keep] : 0
    teachers = (teachers + joining - leaving + mod) % mod
    learned.push(teachers)
  }
  return learned.slice(-keep).reduce((sum, count) => (sum + count) % mod, 0)
}
