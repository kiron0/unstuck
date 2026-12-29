function solve(input: string) {
  const [[n], first, second] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const place: number[] = []
  second.forEach((hall, i) => (place[hall] = i))

  const backwards: number[] = []
  const open = [[0, 0, n]]
  while (open.length) {
    const [start, from, size] = open.pop()!
    if (!size) continue
    const root = first[start]
    const left = place[root] - from
    backwards.push(root)
    open.push([start + 1, from, left])
    open.push([start + left + 1, place[root] + 1, size - left - 1])
  }

  return backwards.reverse().join(" ")
}
