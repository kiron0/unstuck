function small(random: Random) {
  const k = random(1, 14)
  return `${random(1, 13)} ${k} ${random(1, k)}`
}

function large() {
  return "2000 2000 1000"
}

function edges() {
  return ["1 1 1", "1 2 2", "3 2000 1", "5 2000 6", "2000 1 1", "2000 2000 1", "2000 2000 2000", "2000 2 2", "2000 1000 999", "31 31 2", "40 40 20", "1999 1500 3", "18 5 4"]
}
