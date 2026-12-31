function solve(input: string) {
  const [, ...houses] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  houses.sort(([one], [other]) => one - other)
  const places = [...new Set(houses.flatMap(([left, right]) => [left, right]))].sort((one, other) => one - other)
  const heap: number[][] = []

  const put = (house: number[]) => {
    let i = heap.push(house) - 1
    while (i && heap[(i - 1) >> 1][2] < house[2]) {
      heap[i] = heap[(i - 1) >> 1]
      i = (i - 1) >> 1
    }
    heap[i] = house
  }
  const take = () => {
    const last = heap.pop()!
    if (!heap.length) return
    let i = 0
    while (2 * i + 1 < heap.length) {
      let next = 2 * i + 1
      if (next + 1 < heap.length && heap[next + 1][2] > heap[next][2]) next++
      if (heap[next][2] <= last[2]) break
      heap[i] = heap[next]
      i = next
    }
    heap[i] = last
  }

  const changes: string[] = []
  let begun = 0
  let height = 0
  for (const place of places) {
    while (begun < houses.length && houses[begun][0] === place) put(houses[begun++])
    while (heap.length && heap[0][1] <= place) take()
    const top = heap.length ? heap[0][2] : 0
    if (top === height) continue
    height = top
    changes.push(`${place} ${height}`)
  }
  return [changes.length, ...changes].join("\n")
}
