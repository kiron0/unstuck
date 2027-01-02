function solve(input: string) {
  const [[, coldest, warmest], days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let lastForbidden = -1
  let lastCold = -1
  let lastWarm = -1
  let stretches = 0
  days.forEach((degrees, day) => {
    if (degrees < coldest || degrees > warmest) lastForbidden = day
    if (degrees === coldest) lastCold = day
    if (degrees === warmest) lastWarm = day
    stretches += Math.max(0, Math.min(lastCold, lastWarm) - lastForbidden)
  })
  return stretches
}
