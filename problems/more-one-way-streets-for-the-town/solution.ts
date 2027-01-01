function solve(input: string) {
  const [[n, m], ...streets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const from = new Int32Array(n + 2)
  for (const [a] of streets) from[a + 1]++
  for (let i = 1; i <= n + 1; i++) from[i] += from[i - 1]
  const targets = new Int32Array(m)
  const free = from.slice()
  for (const [a, b] of streets) targets[free[a]++] = b

  const group = findGroups(n, from, targets)
  const groups = group.reduce((most, item) => Math.max(most, item), 0) + 1
  if (groups === 1) return 0

  const hasWayIn = new Uint8Array(groups)
  const hasWayOut = new Uint8Array(groups)
  for (const [a, b] of streets) {
    if (group[a] === group[b]) continue
    hasWayOut[group[a]] = 1
    hasWayIn[group[b]] = 1
  }

  const count = (marks: Uint8Array) => marks.filter((mark) => mark === 0).length
  return Math.max(count(hasWayIn), count(hasWayOut))
}

function findGroups(n: number, from: Int32Array, targets: Int32Array) {
  const group = new Int32Array(n + 1).fill(-1)
  const number = new Int32Array(n + 1)
  const low = new Int32Array(n + 1)
  const pointer = from.slice()
  const open: number[] = []
  let visited = 0
  let groups = 0

  for (let start = 1; start <= n; start++) {
    if (number[start] > 0) continue
    const way = [start]
    while (way.length > 0) {
      const place = way[way.length - 1]
      if (number[place] === 0) {
        number[place] = low[place] = ++visited
        open.push(place)
      }
      if (pointer[place] < from[place + 1]) {
        const target = targets[pointer[place]++]
        if (number[target] === 0) way.push(target)
        else if (group[target] < 0) low[place] = Math.min(low[place], number[target])
        continue
      }
      way.pop()
      if (way.length > 0) {
        const parent = way[way.length - 1]
        low[parent] = Math.min(low[parent], low[place])
      }
      if (low[place] < number[place]) continue
      while (group[place] < 0) group[open.pop()!] = groups
      groups++
    }
  }

  return group
}
