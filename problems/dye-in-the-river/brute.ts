function solve(input: string) {
  const [first, second, ...events] = input.trim().split("\n")
  const next = [0, 0, ...second.split(" ").map(Number)]
  const passed = Array<number>(parseInt(first) + 1).fill(0)
  const answers: number[] = []
  for (const event of events) {
    const [kind, point, litres] = event.split(" ")
    if (kind === "?") answers.push(passed[Number(point)])
    else for (let at = Number(point); at > 0; at = next[at]) passed[at] += Number(litres)
  }
  return answers.join("\n")
}
