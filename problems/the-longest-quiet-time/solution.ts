function solve(input: string) {
  const [, ...machines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  machines.sort((one, other) => one[0] - other[0])

  let end = machines[0][0]
  let loud = 0
  let quiet = 0
  for (const [from, to] of machines) {
    quiet = Math.max(quiet, from - end)
    loud += Math.max(0, to - Math.max(from, end))
    end = Math.max(end, to)
  }

  return `${loud} ${quiet}`
}
