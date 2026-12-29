const STEP = 2 ** 18

function solve(input: string) {
  const [n, k, ...heights] = input.trim().split(/\s+/).map(Number)

  const low: number[] = []
  const high: number[] = []
  let lowSize = 0
  let lowSum = 0
  let highSum = 0
  const clean = (heap: number[], start: number) => {
    while (heap.length && Math.abs(heap[0]) % STEP < start) pop(heap)
  }

  let least = Infinity
  let first = 0
  for (let i = 0; i < n; i++) {
    const start = i - k + 1
    if (start > 0) {
      const gone = heights[start - 1] * STEP + start - 1
      if (gone <= -low[0]) {
        lowSum -= heights[start - 1]
        lowSize--
      } else {
        highSum -= heights[start - 1]
      }
    }
    clean(low, start)
    clean(high, start)

    const bush = heights[i] * STEP + i
    if (low.length && bush < -low[0]) {
      push(low, -bush)
      lowSum += heights[i]
      lowSize++
    } else {
      push(high, bush)
      highSum += heights[i]
    }

    const half = Math.ceil(Math.min(i + 1, k) / 2)
    if (lowSize !== half) {
      const up = lowSize > half
      const moved = up ? -pop(low) : pop(high)
      push(up ? high : low, up ? moved : -moved)
      const change = up ? -Math.floor(moved / STEP) : Math.floor(moved / STEP)
      lowSum += change
      highSum -= change
      lowSize = half
      clean(low, start)
      clean(high, start)
    }

    if (start < 0) continue
    const middle = Math.floor(-low[0] / STEP)
    const work = highSum - lowSum + middle * (2 * half - k)
    if (work < least) {
      least = work
      first = start + 1
    }
  }

  return `${least} ${first}`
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
