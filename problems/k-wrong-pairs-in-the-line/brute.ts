function solve(input: string) {
  const [n, k] = input.trim().split(" ").map(Number)
  if (n > 8) throw new Error("Too many people for this way")
  const line: number[] = []
  let ways = 0
  const add = () => {
    if (line.length === n) {
      let wrong = 0
      line.forEach((one, i) => line.slice(i).forEach((other) => (wrong += Number(one > other))))
      if (wrong === k) ways++
      return
    }
    for (let person = 1; person <= n; person++) {
      if (line.includes(person)) continue
      line.push(person)
      add()
      line.pop()
    }
  }
  add()
  return ways
}
