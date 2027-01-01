function solve(input: string) {
  const [[n], radios] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many radios for this way")
  let longest = 0
  for (let from = 0; from < n; from++) {
    for (let to = from; to < n; to++) {
      if (radios.slice(from, to).some((radio) => (radio & radios[to]) !== 0)) break
      longest = Math.max(longest, to - from + 1)
    }
  }
  return String(longest)
}
