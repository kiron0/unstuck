function solve(input: string) {
  const [[n], strengths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many crabs for this way")
  let beach = strengths
  let fights = 0
  while (beach.length > 1) {
    beach.sort((a, b) => b - a)
    const [first, second, ...others] = beach
    beach = first === second ? others : [...others, first - second]
    fights++
  }
  return `${beach.length ? beach[0] : 0} ${fights}`
}
