function solve(input: string) {
  const [, ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const jobs = lines.map(([use, need]) => ({ use, need }))
  jobs.sort((a, b) => a.need - a.use - (b.need - b.use))

  let amount = 0
  for (const { use, need } of jobs) amount = Math.max(amount + use, need)
  return amount
}
