function solve(input: string) {
  const [[n, m], ...sizes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 100000) throw new Error("Too many pairs for this way")
  const pictures = sizes.slice(0, n)
  const frames = sizes.slice(n)
  const holder = new Array<number>(m).fill(-1)
  const give = (picture: number, seen: Set<number>): boolean =>
    frames.some(([width, height], frame) => {
      if (seen.has(frame) || width < pictures[picture][0] || height < pictures[picture][1]) return false
      seen.add(frame)
      if (holder[frame] >= 0 && !give(holder[frame], seen)) return false
      holder[frame] = picture
      return true
    })
  return String(pictures.filter((_, picture) => give(picture, new Set())).length)
}
