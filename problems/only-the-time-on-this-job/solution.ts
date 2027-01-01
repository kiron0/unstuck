function solve(input: string) {
  const [[n], ...notes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const minutes = new Array<number>(n + 1).fill(0)
  const open: number[] = []
  let last = 0
  for (const [time, job] of notes) {
    if (open.length > 0) minutes[open[open.length - 1]] += time - last
    last = time
    if (job > 0) open.push(job)
    else open.pop()
  }

  return minutes.slice(1).join(" ")
}
