function small(random: Random) {
  const phrase = Array.from({ length: random(1, 7) }, () => "ab"[random(0, 1)]).join("")
  const end = Array.from({ length: random(0, 3) }, () => "ab"[random(0, 1)]).join("")
  return phrase.repeat(3).slice(0, random(1, 16)) + end
}

function large(random: Random) {
  return "a".repeat(random(249000, 249990)) + "b" + "a".repeat(250000)
}
