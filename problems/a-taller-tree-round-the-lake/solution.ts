function solve(input: string) {
  const [[n], trees] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const steps = trees.map(() => -1)
  const waiting: number[] = []

  for (let i = 0; i < 2 * n; i++) {
    const tree = trees[i % n]
    while (waiting.length && trees[waiting[waiting.length - 1]] < tree) {
      const place = waiting.pop()!
      steps[place] = i - place
    }
    if (i < n) waiting.push(i)
  }

  return steps.join(" ")
}
