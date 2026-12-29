function solve(input: string) {
  const [[r, c], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const sum = Array.from({ length: r + 1 }, () => Array<number>(c + 1).fill(0))
  for (let i = 1; i <= r; i++) {
    for (let j = 1; j <= c; j++) {
      sum[i][j] = lines[i - 1][j - 1] + sum[i - 1][j] + sum[i][j - 1] - sum[i - 1][j - 1]
    }
  }

  const answers: number[] = []
  for (const [top, left, bottom, right] of lines.slice(r)) {
    answers.push(sum[bottom][right] - sum[top - 1][right] - sum[bottom][left - 1] + sum[top - 1][left - 1])
  }

  return answers.join("\n")
}
