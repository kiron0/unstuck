function solve(input: string) {
  const [n, ...notes] = input.trim().split(/\s+/).map(Number)
  const next = [0, ...notes]

  let slow = 1
  let fast = 1
  do {
    slow = next[slow]
    fast = next[next[fast]]
  } while (fast !== 0 && slow !== fast)

  if (fast === 0) return -1

  let first = 1
  while (first !== slow) {
    first = next[first]
    slow = next[slow]
  }

  let length = 1
  for (let house = next[first]; house !== first; house = next[house]) length++

  return `${first} ${length}`
}
