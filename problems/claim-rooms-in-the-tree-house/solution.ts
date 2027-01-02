function solve(input: string) {
  const [[n, start], rooms] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const above = [0, 0, ...rooms]
  const size = new Int32Array(n + 1).fill(1)
  for (let room = n; room > 1; room--) size[above[room]] += size[room]

  let best = above[start]
  let most = n - size[start]
  for (let room = start + 1; room <= n; room++) {
    if (above[room] === start && size[room] > most) {
      best = room
      most = size[room]
    }
  }
  return `${best} ${most}`
}
