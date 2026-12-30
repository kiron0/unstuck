function solve(input: string) {
  const [first, second] = input.trim().split("\n")
  if (first.length * second.length > 1000000) throw new Error("Too many notes for this way")
  for (let length = Math.min(first.length, second.length); length; length--) {
    for (let start = 0; start + length <= second.length; start++) {
      const tune = second.slice(start, start + length)
      if (first.includes(tune)) return `${length}\n${tune}`
    }
  }
  return "0\n-"
}
