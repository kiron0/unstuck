function solve(input: string) {
  const [[n], stickers, ...pieces] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let size = 1
  while (size < n + 2) size *= 2
  const last = new Int32Array(2 * size)

  const ends: number[][] = Array.from({ length: n + 1 }, () => [])
  pieces.forEach(([, to], i) => ends[to].push(i))
  const answers = Array<number>(pieces.length)

  for (let place = 1; place <= n; place++) {
    const sticker = stickers[place - 1]
    if (sticker <= n) {
      let node = size + sticker - 1
      last[node] = place
      while (node > 1) {
        node >>= 1
        last[node] = Math.min(last[2 * node], last[2 * node + 1])
      }
    }
    for (const i of ends[place]) {
      const [from] = pieces[i]
      let node = 1
      while (node < size) node = 2 * node + (last[2 * node] < from ? 0 : 1)
      answers[i] = node - size + 1
    }
  }

  return answers.join("\n")
}
