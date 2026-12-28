function small(random: Random) {
  const top = [30, 500, 20000][random(0, 2)]
  const [a, b] = [random(1, top), random(1, top)]
  return `${Math.min(a, b)} ${Math.max(a, b)} ${random(0, 9)}`
}

function large() {
  return "1 1000000000000000 2"
}

function edges() {
  const top = "1000000000000000"
  return ["1 1 0", "1 9 9", "9 10 9", "10 10 1", "99 101 0", "90 91 9", `1 ${top} 0`, `1 ${top} 1`, `1 ${top} 9`, `${top} ${top} 1`, `${top} ${top} 0`, `999999999999999 ${top} 9`, "909090909090909 909090909090909 9"]
}
