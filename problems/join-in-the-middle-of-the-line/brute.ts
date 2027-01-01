function solve(input: string) {
  const [n, ...events] = input.trim().split("\n")
  if (Number(n) > 3000) throw new Error("Too many events for this way")
  const line: string[] = []
  const left: string[] = []
  for (const event of events) {
    const [kind, place, person] = event.split(" ")
    const size = line.length
    if (kind === "join") {
      line.splice(place === "front" ? 0 : place === "back" ? size : Math.floor(size / 2), 0, person)
    } else if (size === 0) {
      left.push("-1")
    } else {
      left.push(...line.splice(place === "front" ? 0 : place === "back" ? size - 1 : Math.floor((size - 1) / 2), 1))
    }
  }
  return left.join("\n")
}
