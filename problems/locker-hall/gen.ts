function small(random: Random) {
  const n = random(1, 60)
  const [a, b] = [random(1, n), random(1, n)]
  return `${n} ${Math.min(a, b)} ${Math.max(a, b)}`
}

function large() {
  return "1000000 1 1000000"
}

function edges() {
  return ["1 1 1", "2 2 2", "5 1 5", "1000000 1 1", "1000000 1000000 1000000", "1000000 500000 1000000", "1000000 2 1000000", "999983 1 999983", "720720 1 720720"]
}
