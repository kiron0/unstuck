function solve(input: string) {
  const boxes = input.trim().split("\n")[1].split(" ").map(Number)
  if (boxes.length > 3000) throw new Error("Too many pairs for this way")
  let pairs = 0
  boxes.forEach((a, i) => {
    for (const b of boxes.slice(0, i)) if ((a & b) >= (a ^ b)) pairs++
  })
  return pairs
}
