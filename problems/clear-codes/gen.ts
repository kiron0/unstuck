function small(random: Random) {
  const top = [30, 500, 20000][random(0, 2)]
  const [a, b] = [random(1, top), random(1, top)]
  return `${Math.min(a, b)} ${Math.max(a, b)} ${random(0, 9)}`
}

function large() {
  return "1 1000000000000000 2"
}
