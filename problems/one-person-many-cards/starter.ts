function solve(input: string) {
  const [size, ...lines] = input.trim().split("\n")
  const n = Number(size)
  const cards = lines.map((line) => line.split(" "))

  return `${n} 1`
}
