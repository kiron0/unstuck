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
