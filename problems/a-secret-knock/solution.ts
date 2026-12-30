function solve(input: string) {
  const [row, sign] = input.trim().split("\n")
  const border = new Int32Array(sign.length + 1)

  const follow = (same: number, sound: string) => {
    while (same && sign[same] !== sound) same = border[same]
    return sign[same] === sound ? same + 1 : 0
  }

  for (let i = 1; i < sign.length; i++) border[i + 1] = follow(border[i], sign[i])

  let same = 0
  let places = 0
  let chosen = 0
  let free = 0
  for (let i = 0; i < row.length; i++) {
    same = follow(same, row[i])
    if (same < sign.length) continue
    places++
    if (i + 1 - sign.length >= free) {
      chosen++
      free = i + 1
    }
  }

  return `${places} ${chosen}`
}
