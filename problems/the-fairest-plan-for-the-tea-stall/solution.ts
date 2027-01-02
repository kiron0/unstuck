function solve(input: string) {
  const [[n, people], needs, ...lists] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const start = 0
  const end = people + n + 1
  const links: number[][] = Array.from({ length: end + 1 }, () => [])
  const target: number[] = []
  const free: number[] = []

  function connect(from: number, to: number, room: number) {
    links[from].push(target.length)
    target.push(to)
    free.push(room)
    links[to].push(target.length)
    target.push(from)
    free.push(0)
  }

  for (let helper = 1; helper <= people; helper++) connect(start, helper, 0)
  lists.forEach(([, ...days], i) => {
    const helper = i + 1
    for (const day of days) connect(helper, people + day, 1)
  })
  needs.forEach((need, i) => connect(people + i + 1, end, need))

  let seen: boolean[] = []
  function sendOne(point: number): boolean {
    if (point === end) return true
    seen[point] = true
    for (const link of links[point]) {
      if (free[link] === 0 || seen[target[link]] || !sendOne(target[link])) continue
      free[link]--
      free[link ^ 1]++
      return true
    }
    return false
  }

  let places = needs.reduce((sum, need) => sum + need, 0)
  for (let limit = 1; limit <= n; limit++) {
    for (const link of links[start]) free[link]++
    while (places > 0) {
      seen = new Array<boolean>(end + 1).fill(false)
      if (!sendOne(start)) break
      places--
    }
    if (places === 0) return limit
  }
  return -1
}
