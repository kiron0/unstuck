function solve(input: string) {
  const [[, w], times] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let first = 0

  return times
    .map((time, i) => {
      while (times[first] < time - w) first++
      return i - first + 1
    })
    .join("\n")
}
