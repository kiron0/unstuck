function solve(input: string) {
  const [[n, first, k], links] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 5000) throw new Error("Too many dancers for this way")
  let line = [first]
  while (links[line[line.length - 1] - 1]) line = [...line, links[line[line.length - 1] - 1]]
  const [out] = line.splice(n - k, 1)
  return `${out}\n${line.join(" ")}`
}
