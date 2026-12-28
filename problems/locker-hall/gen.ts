function small(random: Random) {
  const n = random(1, 60)
  const [a, b] = [random(1, n), random(1, n)]
  return `${n} ${Math.min(a, b)} ${Math.max(a, b)}`
}

function large() {
  return "1000000 1 1000000"
}
