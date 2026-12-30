function solve(input: string) {
  const [, a, b, ...ponds] = input.trim().split(/\s+/).map(Number)
  const next = [0].concat(ponds)

  const count = (pond: number) => {
    let ponds = 0
    for (; pond; pond = next[pond]) ponds++
    return ponds
  }

  let first = a
  let second = b
  let ahead = count(a) - count(b)
  for (; ahead > 0; ahead--) first = next[first]
  for (; ahead < 0; ahead++) second = next[second]
  while (first !== second) {
    first = next[first]
    second = next[second]
  }

  return first ? `${first} ${count(first)}` : "none"
}
