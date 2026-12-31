function solve(input: string) {
  const [sizes, cards, ...lines] = input.trim().split("\n")
  const [n] = sizes.split(" ").map(Number)
  const table = () => [new Int32Array(4 * n), new Int32Array(4 * n)]
  const first = table()
  const last = table()
  const longest = table()
  const turned = new Uint8Array(4 * n)

  const join = (block: number, left: number, right: number) => {
    const a = 2 * block
    const b = a + 1
    for (const c of [0, 1]) {
      first[c][block] = first[c][a] === left ? left + first[c][b] : first[c][a]
      last[c][block] = last[c][b] === right ? right + last[c][a] : last[c][b]
      longest[c][block] = Math.max(longest[c][a], longest[c][b], last[c][a] + first[c][b])
    }
  }

  const swap = (block: number) => {
    for (const run of [first, last, longest]) {
      const white = run[0][block]
      run[0][block] = run[1][block]
      run[1][block] = white
    }
    turned[block] ^= 1
  }

  const handDown = (block: number) => {
    if (!turned[block]) return
    swap(2 * block)
    swap(2 * block + 1)
    turned[block] = 0
  }

  const build = (block: number, low: number, high: number) => {
    if (low === high) {
      const colour = cards[low - 1] === "R" ? 1 : 0
      for (const run of [first, last, longest]) run[colour][block] = 1
      return
    }
    const middle = (low + high) >> 1
    build(2 * block, low, middle)
    build(2 * block + 1, middle + 1, high)
    join(block, middle - low + 1, high - middle)
  }

  const turn = (block: number, low: number, high: number, from: number, to: number) => {
    if (from > high || to < low) return
    if (from <= low && high <= to) return swap(block)
    handDown(block)
    const middle = (low + high) >> 1
    turn(2 * block, low, middle, from, to)
    turn(2 * block + 1, middle + 1, high, from, to)
    join(block, middle - low + 1, high - middle)
  }

  let best = 0
  let open = 0
  const look = (block: number, low: number, high: number, from: number, to: number) => {
    if (from > high || to < low) return
    if (from <= low && high <= to) {
      best = Math.max(best, longest[1][block], open + first[1][block])
      open = last[1][block] === high - low + 1 ? open + last[1][block] : last[1][block]
      return
    }
    handDown(block)
    const middle = (low + high) >> 1
    look(2 * block, low, middle, from, to)
    look(2 * block + 1, middle + 1, high, from, to)
  }

  build(1, 1, n)
  const answers: number[] = []
  for (const line of lines) {
    const [type, from, to] = line.split(" ").map(Number)
    if (type === 1) turn(1, 1, n, from, to)
    else {
      best = 0
      open = 0
      look(1, 1, n, from, to)
      answers.push(best)
    }
  }

  return answers.join("\n")
}
