function small(random: Random) {
  const n = random(1, 7)
  const low = random(0, 1)
  return `${n}\n${Array.from({ length: n }, () => random(low, n)).join(" ")}`
}

function large(random: Random) {
  const n = 200000
  const notes = Array.from({ length: n }, (_, i) => i + 2)
  notes[n - 1] = random(1, n)
  return `${n}\n${notes.join(" ")}`
}

function edges() {
  const list = (note: (house: number) => number) => `200000\n${Array.from({ length: 200000 }, (_, i) => note(i + 1)).join(" ")}`
  return [
    "1\n0",
    "1\n1",
    "2\n2 0",
    "2\n2 2",
    list((house) => (house % 200000) + 1),
    list((house) => Math.min(200000, house + 1)),
    list((house) => (house < 200000 ? house + 1 : 0)),
    list((house) => (house < 200000 ? house + 1 : 100000)),
    list((house) => (house < 200000 ? house + 1 : 199999)),
    list((house) => (house === 1 ? 200000 : house - 1)),
  ]
}
