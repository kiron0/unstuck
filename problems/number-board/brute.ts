function solve(input: string) {
  const [, ...buttons] = input.trim().split(/\s+/).map(Number)
  const seen = new Set([0])
  for (const button of new Set(buttons)) {
    for (const number of [...seen]) seen.add(number ^ button)
    if (seen.size > 5000) throw new Error("Too many numbers for this way")
  }
  return `${[...seen].reduce((one, other) => Math.max(one, other))} ${seen.size}`
}
