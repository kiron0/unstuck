function solve(input: string) {
  const [[n, m, d], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const leaving = lines[n]
  const gone = new Set(leaving)
  const villages: number[][] = Array.from({ length: 5002 }, () => [])
  for (let i = 0; i < n; i++) {
    const [song, village] = lines[i]
    if (!gone.has(i + 1)) villages[song].push(village)
  }

  const plays = new Int32Array(m + 1)
  const player = new Int32Array(5002)

  const extend = (start: number) => {
    const from = new Int32Array(m + 1)
    const queue = [start]
    for (const song of queue) {
      for (const village of villages[song]) {
        if (from[village]) continue
        from[village] = song
        if (plays[village]) {
          queue.push(plays[village])
          continue
        }
        let free = village
        while (free) {
          const moved = from[free]
          const before = player[moved]
          plays[free] = moved
          player[moved] = free
          free = before
        }
        return true
      }
    }
    return false
  }

  const answers = new Int32Array(d)
  let songs = 0
  for (let evening = d - 1; evening >= 0; evening--) {
    while (extend(songs + 1)) songs++
    answers[evening] = songs
    const [song, village] = lines[leaving[evening] - 1]
    villages[song].push(village)
  }
  return answers.join(" ")
}
