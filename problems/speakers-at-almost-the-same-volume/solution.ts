function solve(input: string) {
  const [[n], volumes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const heap = volumes.map((volume) => (volume % 2 ? 2 * volume : volume))
  heap.sort((a, b) => b - a)
  let quietest = heap[n - 1]
  let best = heap[0] - quietest

  function lowerTop(volume: number) {
    let place = 0
    for (let child = 1; child < n; child = 2 * place + 1) {
      if (child + 1 < n && heap[child + 1] > heap[child]) child++
      if (heap[child] <= volume) break
      heap[place] = heap[child]
      place = child
    }
    heap[place] = volume
  }

  while (heap[0] % 2 === 0) {
    const volume = heap[0] / 2
    quietest = Math.min(quietest, volume)
    lowerTop(volume)
    best = Math.min(best, heap[0] - quietest)
  }
  return best
}
