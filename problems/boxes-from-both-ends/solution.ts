function solve(input: string) {
  const [[n, k], boxes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let total = 0
  for (const value of boxes.slice(n - k)) total += value

  let best = total
  let fromLeft = 0
  for (let left = 1; left <= k; left++) {
    total += boxes[left - 1] - boxes[n - k + left - 1]
    if (total > best) {
      best = total
      fromLeft = left
    }
  }

  return `${best} ${fromLeft}`
}
