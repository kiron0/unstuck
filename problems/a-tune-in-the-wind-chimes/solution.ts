function solve(input: string) {
  const [notes, tune] = input.trim().split("\n")

  let best = "none"
  let shortest = Infinity
  let from = 0
  while (true) {
    let last = from - 1
    for (let heard = 0; heard < tune.length; heard++) {
      last = notes.indexOf(tune[heard], last + 1)
      if (last < 0) return best
    }

    let first = last + 1
    for (let left = tune.length - 1; left >= 0; left--) first = notes.lastIndexOf(tune[left], first - 1)

    if (last - first < shortest) {
      shortest = last - first
      best = `${first + 1} ${last + 1}`
    }
    from = first + 1
  }
}
