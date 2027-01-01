function solve(input: string) {
  const [[, first], behind] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const next = [0, ...behind]

  let odd = first
  let even = next[first]
  const firstEven = even

  while (even !== 0 && next[even] !== 0) {
    next[odd] = next[even]
    odd = next[odd]
    next[even] = next[odd]
    even = next[even]
  }
  next[odd] = firstEven

  return `${first}\n${next.slice(1).join(" ")}`
}
