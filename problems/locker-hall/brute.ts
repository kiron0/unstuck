function solve(input: string) {
  const [n, a, b] = input.trim().split(/\s+/).map(Number)
  let [best, most] = [0, -1]
  for (let locker = 1; locker <= n; locker++) {
    let touches = 0
    for (let student = a; student <= b; student++) if (locker % student === 0) touches++
    if (touches > most) [best, most] = [locker, touches]
  }
  return `${best} ${most}`
}
