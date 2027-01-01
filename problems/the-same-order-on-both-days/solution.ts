function solve(input: string) {
  const [[n], saturday, sunday] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const places = new Int32Array(n + 1)
  sunday.forEach((runner, i) => (places[runner] = i + 1))

  const tree = new Int32Array(n + 1)
  const mark = (place: number) => {
    for (let i = place; i <= n; i += i & -i) tree[i]++
  }
  const count = (place: number) => {
    let sum = 0
    for (let i = place; i > 0; i -= i & -i) sum += tree[i]
    return sum
  }

  let groups = 0
  saturday.forEach((runner, seen) => {
    const place = places[runner]
    const before = count(place)
    const behind = n - place - (seen - before)
    groups += before * behind
    mark(place)
  })

  return String(groups)
}
