function small(random: Random) {
  return `${random(1, 12)} ${random(1, 30)} ${random(1, 40)}`
}

function large() {
  return "999999999 999999999999999999 999999937"
}

function edges(random: Random) {
  const top = 1000000000
  return [
    "1 1 1",
    "1 1 2",
    `${top} 1 ${top}`,
    `${top} 1000000000000000000 ${top}`,
    "1 1000000000000000000 999999999",
    "2 576460752303423487 1000000000",
    "2 576460752303423488 999999937",
    "999999938 1000000000000000000 999999937",
    `${random(1, top)} ${random(1, top)}${random(100000000, 999999999)} 1`,
    `${random(1, top)} ${random(1, top - 1)}${random(100000000, 999999999)} ${random(1, top)}`,
    `${random(1, top)} ${random(1, top - 1)}${random(100000000, 999999999)} 536870912`,
    `${random(1, top)} 100000 ${random(1, top)}`,
    `${random(1, top)} 99991 ${random(1, top)}`,
    `10 65536 ${random(1, top)}`,
  ]
}
