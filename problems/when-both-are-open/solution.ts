function solve(input: string) {
  const [[n], ...times] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const library = times.slice(0, n)
  const cafe = times.slice(n)

  const both: string[] = []
  let i = 0
  let j = 0
  while (i < library.length && j < cafe.length) {
    const start = Math.max(library[i][0], cafe[j][0])
    const end = Math.min(library[i][1], cafe[j][1])
    if (start < end) both.push(`${start} ${end}`)
    if (library[i][1] < cafe[j][1]) i++
    else j++
  }

  return [both.length, ...both].join("\n")
}
