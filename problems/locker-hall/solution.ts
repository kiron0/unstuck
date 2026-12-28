function solve(input: string) {
  const [n, a, b] = input.trim().split(/\s+/).map(Number)

  const touches = new Int32Array(n + 1)
  for (let student = a; student <= b; student++) {
    for (let locker = student; locker <= n; locker += student) touches[locker]++
  }

  let best = 1
  for (let locker = 2; locker <= n; locker++) {
    if (touches[locker] > touches[best]) best = locker
  }
  return `${best} ${touches[best]}`
}
