function solve(input: string) {
  const [, ...names] = input.trim().split("\n")
  const places = names.reduce((sum, name) => sum + name.length, 1)
  const children = new Int32Array(26 * places)
  const above = new Int32Array(places)
  const depth = new Int32Array(places)
  const isName = new Uint8Array(places)
  let size = 1
  for (const name of names) {
    let node = 0
    for (let i = 0; i < name.length; i++) {
      const branch = 26 * node + name.charCodeAt(i) - 97
      if (children[branch] === 0) {
        above[size] = node
        depth[size] = i + 1
        children[branch] = size++
      }
      node = children[branch]
    }
    isName[node] = 1
  }

  function push(heap: number[], item: number) {
    let i = heap.push(item) - 1
    while (i > 0) {
      const parent = (i - 1) >> 1
      if (heap[parent] >= item) break
      heap[i] = heap[parent]
      i = parent
    }
    heap[i] = item
  }

  function pop(heap: number[]) {
    const item = heap.pop()
    if (item === undefined || heap.length === 0) return
    let i = 0
    for (;;) {
      let child = 2 * i + 1
      if (child + 1 < heap.length && heap[child + 1] > heap[child]) child++
      if (child >= heap.length || heap[child] <= item) break
      heap[i] = heap[child]
      i = child
    }
    heap[i] = item
  }

  const heaps = new Array<number[] | undefined>(size)
  for (let node = size - 1; node > 0; node--) {
    const heap = heaps[node] ?? []
    if (!isName[node]) pop(heap)
    push(heap, depth[node])
    const other = heaps[above[node]] ?? []
    const [small, large] = heap.length < other.length ? [heap, other] : [other, heap]
    for (const item of small) push(large, item)
    heaps[above[node]] = large
    heaps[node] = undefined
  }
  return heaps[0]!.reduce((sum, length) => sum + length, 0)
}
