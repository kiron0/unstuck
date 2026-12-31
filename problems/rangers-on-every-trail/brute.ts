function solve(input: string) {
  const [[n], ...trails] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (trails.reduce((all, [, , least, most]) => all * (most - least + 1), 1) > 100000) throw new Error("Too many plans for this way")
  let fewest = -1
  const more = new Array<number>(n + 1).fill(0)
  const plan = (i: number) => {
    if (i === trails.length) {
      if (more.slice(2, n).some(Boolean)) return
      if (fewest < 0 || more[n] < fewest) fewest = more[n]
      return
    }
    const [a, b, least, most] = trails[i]
    for (let rangers = least; rangers <= most; rangers++) {
      more[a] -= rangers
      more[b] += rangers
      plan(i + 1)
      more[a] += rangers
      more[b] -= rangers
    }
  }
  plan(0)
  return fewest
}
