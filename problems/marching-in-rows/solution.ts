function solve(input: string) {
  const [n, ...groups] = input.trim().split(/\s+/).map(Number)

  const saved = Array<number>(n).fill(0)
  let first = 0
  let middle = 0
  let fresh = 0
  let best = 0
  let start = 0
  for (let last = 0; last < n; last++) {
    fresh = gcd(fresh, groups[last])
    while (gcd(first < middle ? saved[first] : 0, fresh) === 1) {
      if (first === middle) {
        let all = 0
        for (let i = last; i >= first; i--) saved[i] = all = gcd(all, groups[i])
        middle = last + 1
        fresh = 0
      }
      first++
    }
    if (last - first + 1 > best) {
      best = last - first + 1
      start = first + 1
    }
  }

  return best ? `${best} ${start}` : 0
}

function gcd(a: number, b: number) {
  while (b) [a, b] = [b, a % b]
  return a
}
