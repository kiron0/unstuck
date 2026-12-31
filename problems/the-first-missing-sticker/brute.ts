function solve(input: string) {
  const [[n, q], stickers, ...pieces] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 5000000) throw new Error("Too many stickers for this way")
  return pieces.map(([from, to]) => {
    const seen = new Set(stickers.slice(from - 1, to))
    let missing = 1
    while (seen.has(missing)) missing++
    return missing
  }).join("\n")
}
