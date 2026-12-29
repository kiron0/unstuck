function solve(input: string) {
  const [size, ...rows] = input.trim().split("\n")
  const width = Number(size.split(" ")[1]) + 1
  const border = "#".repeat(width)
  const maze = border + rows.map((row) => row + "#").join("") + border

  const steps = new Int32Array(maze.length * 64).fill(-1)
  const queue = [maze.indexOf("S") * 64]
  steps[queue[0]] = 0
  for (const state of queue) {
    const open = state % 64
    const place = (state - open) / 64
    if (maze[place] === "X") return steps[state]
    for (const move of [1, -1, width, -width]) {
      const sign = maze[place + move]
      const gate = "ABCDEF".indexOf(sign)
      if (sign === "#" || (gate >= 0 && !(open & (1 << gate)))) continue
      const plate = "abcdef".indexOf(sign)
      const after = plate < 0 ? open : open ^ (1 << plate)
      const next = (place + move) * 64 + after
      if (steps[next] >= 0) continue
      steps[next] = steps[state] + 1
      queue.push(next)
    }
  }

  return -1
}
