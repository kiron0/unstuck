function solve(input: string) {
  const [[n, first, k], behind] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * k > 2000000) throw new Error("Too many moves for this way")
  const train: number[] = []
  for (let wagon = first; wagon; wagon = behind[wagon - 1]) train.push(wagon)
  for (let move = 0; move < k; move++) train.unshift(train.pop()!)
  const next = behind.map((_, i) => train[train.indexOf(i + 1) + 1] ?? 0)
  return `${train[0]}\n${next.join(" ")}`
}
