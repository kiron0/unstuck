function solve(input: string) {
  const [n, q, ...data] = input.trim().split(/\s+/).map(Number)
  const skis = data.slice(0, n)
  const lengths = [...new Set(skis)].sort((one, other) => one - other)
  const number = new Map(lengths.map((length, i) => [length, i]))

  const left = new Int32Array(20 * n + 1)
  const right = new Int32Array(20 * n + 1)
  const count = new Int32Array(20 * n + 1)
  let nodes = 1
  const add = (old: number, low: number, high: number, place: number) => {
    const node = nodes++
    left[node] = left[old]
    right[node] = right[old]
    count[node] = count[old] + 1
    if (low < high) {
      const middle = (low + high) >> 1
      if (place <= middle) left[node] = add(left[old], low, middle, place)
      else right[node] = add(right[old], middle + 1, high, place)
    }
    return node
  }

  const versions = [0]
  for (const length of skis) versions.push(add(versions[versions.length - 1], 0, lengths.length - 1, number.get(length)!))

  const answers: number[] = []
  for (let i = n; i < n + 3 * q; i += 3) {
    let [from, to, k] = [versions[data[i] - 1], versions[data[i + 1]], data[i + 2]]
    let low = 0
    let high = lengths.length - 1
    while (low < high) {
      const middle = (low + high) >> 1
      const inLeft = count[left[to]] - count[left[from]]
      if (k <= inLeft) {
        ;[from, to, high] = [left[from], left[to], middle]
      } else {
        k -= inLeft
        ;[from, to, low] = [right[from], right[to], middle + 1]
      }
    }
    answers.push(lengths[low])
  }

  return answers.join("\n")
}
