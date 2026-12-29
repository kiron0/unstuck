function solve(input: string) {
  const [n, , ...data] = input.trim().split(/\s+/).map(Number)
  const roads: number[][] = Array.from({ length: n }, () => [])
  for (let i = 0; i < 3 * (n - 1); i += 3) {
    roads[data[i] - 1].push(data[i + 1] - 1, data[i + 2])
    roads[data[i + 1] - 1].push(data[i] - 1, data[i + 2])
  }

  const done = new Uint8Array(n)
  const from = new Int32Array(n)
  const size = new Int32Array(n)
  const walk = (start: number, way: Int32Array) => {
    const piece = [start]
    from[start] = -1
    way[start] = 0
    for (const village of piece) {
      size[village] = 1
      for (let i = 0; i < roads[village].length; i += 2) {
        const next = roads[village][i]
        if (done[next] || next === from[village]) continue
        from[next] = village
        way[next] = way[village] + roads[village][i + 1]
        piece.push(next)
      }
    }
    return piece
  }

  const spare = new Int32Array(n)
  const ways = Array.from({ length: 17 }, () => new Int32Array(n))
  const above = new Int32Array(n)
  const level = new Int32Array(n)
  const pieces = [[0, -1]]
  for (const [start, outer] of pieces) {
    const piece = walk(start, spare)
    let i = piece.length - 1
    while (2 * size[piece[i]] < piece.length) {
      size[from[piece[i]]] += size[piece[i]]
      i--
    }
    const middle = piece[i]
    above[middle] = outer
    level[middle] = outer < 0 ? 0 : level[outer] + 1
    walk(middle, ways[level[middle]])
    done[middle] = 1
    for (let j = 0; j < roads[middle].length; j += 2) {
      if (!done[roads[middle][j]]) pieces.push([roads[middle][j], middle])
    }
  }

  const best = Array<number>(n).fill(Infinity)
  const open = (village: number) => {
    for (let place = village; place >= 0; place = above[place]) {
      best[place] = Math.min(best[place], ways[level[place]][village])
    }
  }
  const ask = (village: number) => {
    let nearest = Infinity
    for (let hub = village; hub >= 0; hub = above[hub]) {
      nearest = Math.min(nearest, best[hub] + ways[level[hub]][village])
    }
    return nearest
  }

  open(0)
  const answers: number[] = []
  for (let i = 3 * (n - 1); i < data.length; i += 2) {
    if (data[i] === 1) open(data[i + 1] - 1)
    else answers.push(ask(data[i + 1] - 1))
  }

  return answers.join("\n")
}
