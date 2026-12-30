function solve(input: string) {
  const [[n], [first, second, concert], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const near: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b, price] of roads) {
    near[a].push(b, price)
    near[b].push(a, price)
  }

  const search = (start: number) => {
    const prices = new Array<number>(n + 1).fill(Infinity)
    const heap: number[][] = []
    const put = (price: number, place: number) => {
      let i = heap.push([]) - 1
      while (i && heap[(i - 1) >> 1][0] > price) {
        heap[i] = heap[(i - 1) >> 1]
        i = (i - 1) >> 1
      }
      heap[i] = [price, place]
    }
    const take = () => {
      const top = heap[0]
      const last = heap.pop()!
      if (!heap.length) return top
      let i = 0
      while (2 * i + 1 < heap.length) {
        let next = 2 * i + 1
        if (next + 1 < heap.length && heap[next + 1][0] < heap[next][0]) next++
        if (heap[next][0] >= last[0]) break
        heap[i] = heap[next]
        i = next
      }
      heap[i] = last
      return top
    }

    prices[start] = 0
    put(0, start)
    while (heap.length) {
      const [price, place] = take()
      if (price > prices[place]) continue
      const list = near[place]
      for (let i = 0; i < list.length; i += 2) {
        const next = list[i]
        const total = price + list[i + 1]
        if (total >= prices[next]) continue
        prices[next] = total
        put(total, next)
      }
    }
    return prices
  }

  const [one, other, end] = [first, second, concert].map(search)
  let cheapest = Infinity
  let meeting = 0
  for (let place = 1; place <= n; place++) {
    const total = one[place] + other[place] + end[place]
    if (total >= cheapest) continue
    cheapest = total
    meeting = place
  }
  return `${cheapest} ${meeting}`
}
