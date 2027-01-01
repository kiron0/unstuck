function solve(input: string) {
  const [[n, waffles], irons] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000 || waffles > 2000) throw new Error("Too many waffles for this way")
  const done = irons.map((seconds) => seconds)
  let time = 0
  for (let waffle = 0; waffle < waffles; waffle++) {
    let next = 0
    for (let i = 1; i < n; i++) if (done[i] < done[next]) next = i
    time = done[next]
    done[next] += irons[next]
  }
  return String(time)
}
