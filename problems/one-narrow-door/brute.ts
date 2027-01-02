function solve(input: string) {
  const [[n], arrival, direction] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 500 || arrival[n - 1] > 2000) throw new Error("Too many seconds for this way")
  const passed = new Array<number>(n).fill(-1)
  let before = -1
  for (let second = 0; passed.includes(-1); second++) {
    const waiting = arrival.flatMap((t, person) => (t <= second && passed[person] === -1 ? [person] : []))
    const sides = new Set(waiting.map((person) => direction[person]))
    if (waiting.length === 0) {
      before = -1
      continue
    }
    const side = sides.size === 1 ? direction[waiting[0]] : before === -1 ? 1 : before
    passed[waiting.find((person) => direction[person] === side)!] = second
    before = side
  }
  return passed.join(" ")
}
