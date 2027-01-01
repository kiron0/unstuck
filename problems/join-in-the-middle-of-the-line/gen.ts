const places = ["front", "middle", "back"]

function build(events: string[]) {
  const all = events.some((event) => event.startsWith("leave")) ? events : [...events.slice(1), "leave middle"]
  return [all.length, ...all].join("\n")
}

function list(length: number, event: (i: number) => string) {
  return build(Array.from({ length }, (_, i) => event(i)))
}

function any(random: Random, joins: number, most: number) {
  const place = places[random(0, 2)]
  return random(1, 100) <= joins ? `join ${place} ${random(1, most)}` : `leave ${place}`
}

function small(random: Random) {
  const joins = [40, 55, 75][random(0, 2)]
  return list(random(1, 16), () => any(random, joins, 30))
}

function large(random: Random) {
  return list(200000, () => any(random, 60, 1000000000))
}

function edges(random: Random) {
  const n = 200000
  const half = n / 2
  return [
    "1\nleave middle",
    "2\njoin middle 5\nleave front",
    "4\njoin front 1\nleave back\nleave back\nleave front",
    list(n, (i) => (i < half ? `join front ${i + 1}` : "leave back")),
    list(n, (i) => (i < half ? `join back ${i + 1}` : "leave front")),
    list(n, (i) => (i < half ? `join middle ${i + 1}` : "leave middle")),
    list(n, (i) => (i < half ? `join front ${i + 1}` : "leave middle")),
    list(n, (i) => (i < half ? `join back ${i + 1}` : `leave ${places[i % 3]}`)),
    list(n, (i) => (i % 2 ? `leave ${places[random(0, 2)]}` : `join ${places[random(0, 2)]} ${i + 1}`)),
    list(n, () => `leave ${places[random(0, 2)]}`),
    list(n, (i) => (i < n - 1 ? `join ${places[i % 3]} ${1000000000 - i}` : "leave middle")),
    list(3000, () => any(random, 65, 500)),
  ]
}
