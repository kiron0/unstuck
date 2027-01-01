function solve(input: string) {
  const [, radios] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let busy = 0
  let start = 0
  let longest = 0
  radios.forEach((radio, i) => {
    while ((busy & radio) !== 0) busy ^= radios[start++]
    busy |= radio
    longest = Math.max(longest, i - start + 1)
  })

  return String(longest)
}
