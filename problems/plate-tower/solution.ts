function solve(input: string) {
  const log = input.trim()

  const obstacles = [-1]
  let longest = 0
  let parts = 0
  for (let step = 0; step < log.length; step++) {
    const open = obstacles[obstacles.length - 1]
    const fits = open >= 0 && log[open] !== log[step] && log[open] === log[step].toUpperCase()
    if (!fits) {
      obstacles.push(step)
      continue
    }
    obstacles.pop()
    const length = step - obstacles[obstacles.length - 1]
    if (length > longest) {
      longest = length
      parts = 0
    }
    if (length === longest) parts++
  }

  return `${longest} ${parts}`
}
