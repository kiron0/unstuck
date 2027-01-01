function solve(input: string) {
  const [[n, m], first, second] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14 || m > 200) throw new Error("The diaries are too long for this way")
  let longest = 0
  for (let set = 0; set < 1 << n; set++) {
    const row = first.filter((_, i) => (set >> i) & 1)
    if (row.some((height, i) => i > 0 && height <= row[i - 1])) continue
    let at = 0
    for (const height of second) if (height === row[at]) at++
    if (at === row.length) longest = Math.max(longest, row.length)
  }
  return String(longest)
}
