function solve(input: string) {
  const [n, m, ...data] = input.trim().split(/\s+/).map(Number)
  const from: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let i = 0; i < 3 * m; i += 3) {
    from[data[i]].push(data[i + 1], data[i + 2])
    from[data[i + 1]].push(data[i], data[i + 2])
  }

  const search = (start: number) => {
    const best = Array<number>(n + 1).fill(Infinity)
    const heap: number[] = []
    best[start] = 0
    push(heap, start)
    while (heap.length) {
      const top = pop(heap)
      const place = top % (n + 1)
      const time = (top - place) / (n + 1)
      if (time > best[place]) continue
      const roads = from[place]
      for (let i = 0; i < roads.length; i += 2) {
        const arrive = time + roads[i + 1]
        if (arrive >= best[roads[i]]) continue
        best[roads[i]] = arrive
        push(heap, arrive * (n + 1) + roads[i])
      }
    }
    return best
  }

  const before = search(1)
  const after = search(n)
  const slots: number[][] = []
  const answers = Array<string>(m).fill("never")
  for (let road = 0; road < m; road++) {
    const [a, b, minutes] = data.slice(3 * road, 3 * road + 3)
    const fastest = Math.min(before[a] + after[b], before[b] + after[a]) + minutes
    if (fastest > before[n]) continue
    const start = Math.min(before[a], before[b])
    slots.push([start, start + minutes, road])
  }

  slots.sort((one, other) => one[0] - other[0])
  let latest = 0
  slots.forEach(([start, end, road], i) => {
    const next = i + 1 < slots.length ? slots[i + 1][0] : Infinity
    answers[road] = latest <= start && end <= next ? "always" : "sometimes"
    latest = Math.max(latest, end)
  })

  return answers.join("\n")
}

function push(heap: number[], value: number) {
  let at = heap.length
  while (at > 0) {
    const parent = (at - 1) >> 1
    if (heap[parent] <= value) break
    heap[at] = heap[parent]
    at = parent
  }
  heap[at] = value
}

function pop(heap: number[]) {
  const top = heap[0]
  const value = heap.pop()!
  let at = 0
  while (2 * at + 1 < heap.length) {
    let child = 2 * at + 1
    if (heap[child + 1] < heap[child]) child++
    if (heap[child] >= value) break
    heap[at] = heap[child]
    at = child
  }
  if (heap.length) heap[at] = value
  return top
}
