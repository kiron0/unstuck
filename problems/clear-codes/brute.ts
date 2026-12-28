function solve(input: string) {
  const [a, b, d] = input.trim().split(/\s+/).map(Number)
  let count = 0
  for (let code = a; code <= b; code++) {
    let fine = true
    for (let rest = code; rest > 9; rest = Math.floor(rest / 10)) {
      if (Math.abs((rest % 10) - (Math.floor(rest / 10) % 10)) < d) fine = false
    }
    if (fine) count++
  }
  return count
}
