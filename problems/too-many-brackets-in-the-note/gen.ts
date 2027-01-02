function note(random: Random, brackets: number, letters: number) {
  const list = [
    ...Array.from({ length: brackets }, () => (random(0, 1) ? "(" : ")")),
    ...Array.from({ length: letters }, () => String.fromCharCode(96 + random(1, 3))),
  ]
  for (let i = list.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = list[i]
    list[i] = list[j]
    list[j] = item
  }
  return list.join("")
}

function small(random: Random) {
  return note(random, random(1, 10), random(1, 4))
}

function large(random: Random) {
  return note(random, 20, 5)
}

function edges(random: Random) {
  return [
    "a",
    "a())",
    "((a)",
    "(a)",
    "))a((",
    "()a()",
    "a" + "(".repeat(20),
    ")".repeat(20) + "a",
    "a" + "()".repeat(10),
    "()".repeat(9) + "a))",
    "((a" + "()".repeat(9),
    "()".repeat(5) + "a" + ")".repeat(10),
    "(".repeat(10) + "a" + "()".repeat(5),
    "())())())())())())a",
    "a(()(()(()(()(()(()(",
    "abcdefghijklmnopqrstuvwxy",
    "(())))a((()())b)()(c",
    note(random, 12, 13),
  ]
}
