function solve(input: string) {
  const [numbers, train] = input.trim().split("\n")
  const [n, swaps] = numbers.split(" ").map(Number)

  const tree = new Int32Array(n + 1)
  for (let i = 1; i <= n; i++) tree[i] = i & -i
  const leave = (place: number) => {
    for (let i = place + 1; i <= n; i += i & -i) tree[i]--
  }
  const waiting = (place: number) => {
    let count = 0
    for (let i = place; i > 0; i -= i & -i) count += tree[i]
    return count
  }

  const places: number[][] = Array.from({ length: 26 }, () => [])
  for (let i = n - 1; i >= 0; i--) places[train.charCodeAt(i) - 97].push(i)

  let left = swaps
  const word: string[] = []
  while (word.length < n) {
    for (const list of places) {
      if (list.length === 0) continue
      const place = list[list.length - 1]
      const cost = waiting(place)
      if (cost > left) continue
      left -= cost
      leave(place)
      list.pop()
      word.push(train[place])
      break
    }
  }

  return word.join("")
}
