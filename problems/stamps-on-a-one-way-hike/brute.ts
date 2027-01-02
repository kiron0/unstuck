function solve(input: string) {
  const [size, stamps, ...lines] = input.trim().split("\n")
  const [n, m] = size.split(" ").map(Number)
  if (n > 9 || m > 20) throw new Error("Too many hikes for this way")
  const paths = lines.map((line) => line.split(" ").map(Number))
  let circle = false
  let answer = 0
  function walk(hike: number[]) {
    const letters = hike.map((hut) => stamps[hut - 1])
    for (const letter of letters) answer = Math.max(answer, letters.filter((other) => other === letter).length)
    for (const [a, b] of paths) {
      if (a !== hike[hike.length - 1]) continue
      if (hike.includes(b)) circle = true
      else walk([...hike, b])
    }
  }
  for (let hut = 1; hut <= n; hut++) walk([hut])
  return circle ? -1 : answer
}
