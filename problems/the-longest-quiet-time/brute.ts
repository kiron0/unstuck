function solve(input: string) {
  const [, ...machines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const last = Math.max(...machines.slice(0, 5000).map(([, to]) => to))
  if (machines.length > 5000 || last > 20000) throw new Error("The day is too long for this way")
  const minutes = Array<boolean>(last).fill(false)
  for (const [from, to] of machines) minutes.fill(true, from, to)
  let quiet = 0
  let run = -Infinity
  for (const loud of minutes) {
    if (loud) quiet = Math.max(quiet, run)
    run = loud ? 0 : run + 1
  }
  return `${minutes.filter(Boolean).length} ${quiet}`
}
