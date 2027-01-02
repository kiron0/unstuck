function solve(input: string) {
  const [, heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const blocks: number[] = []
  for (const height of heights) {
    let highest = height
    while (blocks.length > 0 && blocks[blocks.length - 1] > height) {
      highest = Math.max(highest, blocks.pop() ?? 0)
    }
    blocks.push(highest)
  }
  return blocks.length
}
