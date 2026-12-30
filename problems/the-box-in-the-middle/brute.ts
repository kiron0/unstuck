function solve(input: string) {
  const [[n], boxes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many boxes for this way")
  const sum = (part: number[]) => part.reduce((all, box) => all + box, 0)
  const fair = boxes.flatMap((_, i) => (sum(boxes.slice(0, i)) === sum(boxes.slice(i + 1)) ? [i + 1] : []))
  return `${fair.length} ${fair[0] ?? 0}`
}
