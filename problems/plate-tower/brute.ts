function solve(input: string) {
  const log = input.trim()
  const lengths: number[] = []
  for (let start = 0; start < log.length; start++) {
    const tower: string[] = []
    for (let end = start; end < log.length; end++) {
      const plate = log[end]
      if (plate >= "A" && plate <= "Z") tower.push(plate)
      else if (tower.pop() !== plate.toUpperCase()) break
      if (!tower.length) lengths.push(end - start + 1)
    }
  }
  const longest = Math.max(0, ...lengths)
  return `${longest} ${lengths.filter((length) => length === longest).length}`
}
