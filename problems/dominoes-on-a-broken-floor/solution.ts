const FREE = -1

function solve(input: string) {
  const [size, ...rows] = input.trim().split("\n")
  const width = Number(size.split(" ")[1]) + 2
  const border = "#".repeat(width)
  const floor = [border, ...rows.map((row) => `#${row}#`), border].join("")
  const partners = new Int32Array(floor.length).fill(FREE)
  const asked = new Int32Array(floor.length).fill(FREE)
  let round = 0

  function findPartner(dark: number): boolean {
    for (const light of [dark + 1, dark + width, dark - 1, dark - width]) {
      if (floor[light] === "#" || asked[light] === round) continue
      asked[light] = round
      if (partners[light] === FREE || findPartner(partners[light])) {
        partners[light] = dark
        return true
      }
    }
    return false
  }

  let count = 0
  for (let tile = 0; tile < floor.length; tile++) {
    const isDark = (Math.floor(tile / width) + (tile % width)) % 2 === 0
    if (floor[tile] === "#" || !isDark) continue
    round++
    if (findPartner(tile)) count++
  }
  return count
}
