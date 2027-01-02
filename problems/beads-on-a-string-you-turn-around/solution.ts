function solve(input: string) {
  const [beads, count, ...actions] = input.trim().split("\n")
  const q = Number(count)
  const row = new Array<string>(beads.length + 2 * q)
  let front = q
  let back = q
  for (const letter of beads) row[back++] = letter

  let turned = false
  for (const action of actions) {
    const [verb, side, letter] = action.split(" ")
    const atFront = (side === "left") !== turned
    if (verb === "turn") turned = !turned
    else if (verb === "add" && atFront) row[--front] = letter
    else if (verb === "add") row[back++] = letter
    else if (front < back && atFront) front++
    else if (front < back) back--
  }

  const result = row.slice(front, back)
  if (turned) result.reverse()
  return result.join("") || "empty"
}
