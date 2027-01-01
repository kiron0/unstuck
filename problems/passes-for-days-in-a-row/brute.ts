function solve(input: string) {
  const [[n, k], tickets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many groups for this way")

  function split(rest: number[]): number[] | undefined {
    if (rest.length === 0) return []
    for (let begin = rest[0] - k + 1; begin <= rest[0]; begin++) {
      const later = [...rest]
      const days = Array.from({ length: k }, (_, i) => begin + i)
      const fits = days.every((day) => {
        const place = later.indexOf(day)
        if (place >= 0) later.splice(place, 1)
        return place >= 0
      })
      const found = fits ? split(later) : undefined
      if (found) return [begin, ...found]
    }
  }

  return split(tickets)?.sort((a, b) => a - b).join(" ") ?? "none"
}
