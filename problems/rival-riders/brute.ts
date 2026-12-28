function solve(input: string) {
  const [[n], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const times: number[] = []
  const go = (at: number, time: number, seen: number[]) => {
    if (at === n) times.push(time)
    else for (const [from, to, minutes] of roads) if (from === at && !seen.includes(to)) go(to, time + minutes, [...seen, to])
  }
  go(1, 0, [1])
  if (!times.length) return "-1"
  const best = times.reduce((a, b) => Math.min(a, b))
  return `${best} ${times.filter((time) => time === best).length % 1000000007}`
}
