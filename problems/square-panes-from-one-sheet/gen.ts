function small(random: Random) {
  const most = [8, 24][random(0, 1)]
  return `${random(1, most)} ${random(1, most)}`
}

function large(random: Random) {
  return `${random(380, 400)} ${random(380, 400)}`
}

function edges() {
  return ["1 1", "1 2", "2 1", "1 400", "400 1", "400 400", "399 400", "400 399", "6 5", "5 6", "377 233", "200 400", "397 389", "1 7", "23 24"]
}
