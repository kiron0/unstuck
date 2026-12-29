function solve(input: string) {
  const [n, k, ...prices] = input.trim().split(/\s+/).map(Number)

  const total = [0]
  const queue = [0]
  let front = 0
  for (let hut = 1; hut <= n; hut++) {
    if (queue[front] < hut - k) front++
    const price = prices[hut - 1]
    if (price < 0 || front === queue.length) continue

    total[hut] = total[queue[front]] + price
    while (queue.length > front && total[queue[queue.length - 1]] >= total[hut]) queue.pop()
    queue.push(hut)
  }

  return total[n] ?? -1
}
