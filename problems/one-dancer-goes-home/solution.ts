function solve(input: string) {
  const [[, first, k], links] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const next = [first].concat(links)

  let ahead = 0
  let behind = 0
  for (let i = 0; i < k; i++) ahead = next[ahead]
  while (next[ahead]) {
    ahead = next[ahead]
    behind = next[behind]
  }

  const out = next[behind]
  next[behind] = next[out]

  const rest: number[] = []
  for (let dancer = next[0]; dancer; dancer = next[dancer]) rest.push(dancer)
  return `${out}\n${rest.join(" ")}`
}
