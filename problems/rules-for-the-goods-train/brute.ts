function solve(input: string) {
  const [rule, , ...trains] = input.trim().split("\n")
  if (rule.length > 24 || trains.some((train) => train.length > 12)) throw new Error("Too long for this way")
  const pattern = new RegExp(`^(?:${rule})$`)
  return trains.map((train) => (pattern.test(train) ? "yes" : "no")).join("\n")
}
