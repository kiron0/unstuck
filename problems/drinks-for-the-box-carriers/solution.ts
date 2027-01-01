function solve(input: string) {
  const [[n, m, drinks, extra], boxes, helpers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  boxes.sort((a, b) => a - b)
  helpers.sort((a, b) => b - a)

  function possible(count: number) {
    const able: number[] = []
    let strongest = 0
    let next = 0
    let left = drinks
    for (let box = count - 1; box >= 0; box--) {
      const weight = boxes[box]
      while (next < count && helpers[next] + extra >= weight) able.push(helpers[next++])
      if (strongest === able.length) return false
      if (able[strongest] >= weight) {
        strongest += 1
      } else {
        if (left === 0) return false
        left--
        able.pop()
      }
    }
    return true
  }

  let low = 0
  let high = Math.min(n, m)
  while (low < high) {
    const middle = Math.ceil((low + high) / 2)
    if (possible(middle)) low = middle
    else high = middle - 1
  }
  return low
}
