function solve(input: string) {
  const [n, k] = input.trim().split(/\s+/).map(Number)

  const reach = Array<number>(k + 1).fill(0)
  let tests = 0
  let before = 0
  while (reach[k] < n) {
    before = reach[k]
    for (let ropes = k; ropes > 0; ropes--) reach[ropes] += reach[ropes - 1] + 1
    tests++
  }

  return `${tests} ${n - before}`
}
