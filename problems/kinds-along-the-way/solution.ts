function solve(input: string) {
  const [[n, q], kinds, ...pairs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const links: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of pairs.slice(0, n - 1)) {
    links[a].push(b)
    links[b].push(a)
  }

  const walk = new Int32Array(2 * n)
  const enter = new Int32Array(n + 1).fill(-1)
  const leave = new Int32Array(n + 1).fill(2 * n)
  const above = [new Int32Array(n + 1)]
  const open = [1]
  for (let time = 0; time < 2 * n; time++) {
    const mark = open.pop()!
    const place = Math.abs(mark)
    walk[time] = place
    if (mark < 0) {
      leave[place] = time
      continue
    }
    enter[place] = time
    open.push(-place)
    for (const next of links[place]) {
      if (next === above[0][place]) continue
      above[0][next] = place
      open.push(next)
    }
  }
  for (let step = 0; 2 ** step < n; step++) above.push(above[step].map((place) => above[step][place]))

  const contains = (a: number, b: number) => enter[a] <= enter[b] && leave[b] <= leave[a]
  const meet = (a: number, b: number) => {
    if (contains(a, b)) return a
    let place = a
    for (let step = above.length - 1; step >= 0; step--) {
      if (!contains(above[step][place], b)) place = above[step][place]
    }
    return above[0][place]
  }

  const size = Math.ceil((2 * n) / Math.sqrt(q))
  const questions = pairs.slice(n - 1).map(([one, two], index) => {
    const [a, b] = enter[one] <= enter[two] ? [one, two] : [two, one]
    const turn = meet(a, b)
    const from = turn === a ? enter[a] : leave[a]
    return { index, from, to: enter[b], top: turn === a ? 0 : turn, block: Math.floor(from / size) }
  })
  questions.sort((x, y) => x.block - y.block || (x.block % 2 ? y.to - x.to : x.to - y.to))

  const counts = new Int32Array(n + 1)
  const inside = new Uint8Array(n + 1)
  let different = 0
  const toggle = (place: number) => {
    const kind = kinds[place - 1]
    inside[place] ^= 1
    if (inside[place]) {
      if (counts[kind]++ === 0) different++
    } else if (--counts[kind] === 0) different--
  }

  const answers: number[] = []
  let low = 0
  let high = -1
  for (const { index, from, to, top } of questions) {
    while (low > from) toggle(walk[--low])
    while (high < to) toggle(walk[++high])
    while (low < from) toggle(walk[low++])
    while (high > to) toggle(walk[high--])
    let seen = different
    if (top > 0 && counts[kinds[top - 1]] === 0) seen++
    answers[index] = seen
  }

  return answers.join("\n")
}
