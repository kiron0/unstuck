function solve(input: string) {
  const [[n], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many pairs for this way")
  const endings: bigint[] = []
  let total = 0n
  heights.forEach((height, i) => {
    let ending = 1n
    for (let j = 0; j < i; j++) if (heights[j] < height) ending += endings[j]
    endings.push(ending)
    total += ending
  })
  return total % 1000000007n
}
