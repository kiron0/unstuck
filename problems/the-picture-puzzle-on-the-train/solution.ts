function solve(input: string) {
  const [, ...trays] = input.trim().split("\n")
  const beside = [[1, 4], [0, 2, 5], [1, 3, 6], [2, 7], [0, 5], [1, 4, 6], [2, 5, 7], [3, 6]]
  const slides = new Map([["12345670", 0]])
  const queue = ["12345670"]

  while (queue.length) {
    const tray = queue.shift()!
    const gap = tray.indexOf("0")
    for (const place of beside[gap]) {
      const [left, right] = place < gap ? [place, gap] : [gap, place]
      const next = tray.slice(0, left) + tray[right] + tray.slice(left + 1, right) + tray[left] + tray.slice(right + 1)
      if (slides.has(next)) continue
      slides.set(next, slides.get(tray)! + 1)
      queue.push(next)
    }
  }

  return trays.map((tray) => slides.get(tray.replaceAll(" ", "")) ?? -1).join("\n")
}
