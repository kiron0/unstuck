function solve(input: string) {
  const [[n, k], ...masts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const places = masts.map(([place]) => place)
  const worth = masts.map(([place, height]) => height - place)

  const queue: number[] = []
  let front = 0
  let longest = -1
  for (let i = 0; i < n; i++) {
    while (front < queue.length && places[i] - places[queue[front]] > k) front++
    if (front < queue.length) longest = Math.max(longest, worth[queue[front]] + masts[i][1] + places[i])

    while (queue.length > front && worth[queue[queue.length - 1]] <= worth[i]) queue.pop()
    queue.push(i)
  }

  return String(longest)
}
