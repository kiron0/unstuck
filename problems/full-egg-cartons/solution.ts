function solve(input: string) {
  const [[, k], eggs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const seen = new Map([[0, { first: 0, count: 1 }]])
  let rest = 0
  let groups = 0
  let longest = 0

  eggs.forEach((amount, i) => {
    const day = i + 1
    rest = (rest + amount) % k
    const earlier = seen.get(rest)
    if (!earlier) {
      seen.set(rest, { first: day, count: 1 })
      return
    }
    groups += earlier.count++
    longest = Math.max(longest, day - earlier.first)
  })

  return `${groups} ${longest}`
}
