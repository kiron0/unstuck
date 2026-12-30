function solve(input: string) {
  const [, boxes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const total = boxes.reduce((sum, box) => sum + box, 0)

  let left = 0
  let fair = 0
  let first = 0
  for (let i = 0; i < boxes.length; i++) {
    const right = total - left - boxes[i]
    if (left === right) {
      if (!fair) first = i + 1
      fair++
    }
    left += boxes[i]
  }

  return `${fair} ${first}`
}
