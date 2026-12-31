function solve(input: string) {
  const [[, most], weights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  weights.sort((a, b) => a - b)
  let next = 0
  let reach = 0
  let bought = 0

  while (reach < most) {
    if (next < weights.length && weights[next] <= reach + 1) reach += weights[next++]
    else {
      reach += reach + 1
      bought++
    }
  }

  return bought
}
