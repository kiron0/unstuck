function solve(input: string) {
  const [[n], heights, ...trails] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const level = ([a, b]: number[]) => Math.max(heights[a - 1], heights[b - 1])
  const group = Array.from({ length: n + 1 }, (_, hut) => hut)
  const top = [0, ...heights]
  const many = new Array<number>(n + 1).fill(1)
  let pairs = 0

  function find(hut: number) {
    while (group[hut] !== hut) {
      group[hut] = group[group[hut]]
      hut = group[hut]
    }
    return hut
  }

  for (const [a, b] of trails.sort((one, other) => level(one) - level(other))) {
    let high = find(a)
    let low = find(b)
    if (top[high] < top[low]) [high, low] = [low, high]
    if (top[high] === top[low]) {
      pairs += many[high] * many[low]
      many[high] += many[low]
    }
    group[low] = high
  }

  return pairs
}
