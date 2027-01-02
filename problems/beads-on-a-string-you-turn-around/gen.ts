function list<T>(length: number, item: (i: number) => T) {
  return Array.from({ length }, (_, i) => item(i))
}

function letter(random: Random, kinds: number) {
  return String.fromCharCode(96 + random(1, kinds))
}

function build(beads: string, actions: string[]) {
  return `${beads}\n${actions.length}\n${actions.join("\n")}`
}

function action(random: Random, kinds: number, turns: number, takes: number) {
  if (random(1, 100) <= turns) return "turn"
  const side = ["left", "right"][random(0, 1)]
  return random(1, 100) <= takes ? `take ${side}` : `add ${side} ${letter(random, kinds)}`
}

function word(random: Random, length: number, kinds: number) {
  return list(length, () => letter(random, kinds)).join("")
}

function small(random: Random) {
  const kinds = random(2, 26)
  const takes = random(20, 80)
  return build(word(random, random(1, 6), kinds), list(random(1, 14), () => action(random, kinds, 30, takes)))
}

function large(random: Random) {
  const takes = random(20, 60)
  const turns = [5, 50, 90][random(0, 2)]
  return build(word(random, 200000, 26), list(200000, () => action(random, 26, turns, takes)))
}

function edges(random: Random) {
  const n = 200000
  const all = word(random, n, 26)
  return [
    build("a", ["turn"]),
    build("a", ["take left"]),
    build("a", ["take right", "take left", "turn", "add left b", "add left c"]),
    build("ab", ["turn", "add left c"]),
    build("ab", ["turn", "take right"]),
    build("ab", ["turn", "turn", "add left c"]),
    build(all, list(n, () => "turn")),
    build(all, list(n - 1, () => "turn")),
    build(all, list(n, () => "take left")),
    build(all, list(n, (i) => (i % 2 ? "turn" : "take left"))),
    build("x", list(n, (i) => (i % 2 ? "turn" : `add left ${letter(random, 26)}`))),
    build("x", list(n, () => `add left ${letter(random, 26)}`)),
    build(word(random, 1000, 26), list(3000, () => action(random, 26, 30, 50))),
  ]
}
