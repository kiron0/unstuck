function solve(input: string) {
  const [beads, count, ...actions] = input.trim().split("\n")
  if (Number(count) > 3000 || beads.length > 3000) throw new Error("Too many beads for this way")
  let text = beads
  for (const action of actions) {
    if (action === "turn") text = [...text].reverse().join("")
    else if (action === "take left") text = text.slice(1)
    else if (action === "take right") text = text.slice(0, -1)
    else if (action.startsWith("add left")) text = action.slice(-1) + text
    else text += action.slice(-1)
  }
  return text === "" ? "empty" : text
}
