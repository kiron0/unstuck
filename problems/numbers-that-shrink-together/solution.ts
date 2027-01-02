function solve(input: string) {
  const [[a, b], red, blue, ...friends] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const primes = new Set<number>()
  for (const card of [...red, ...blue]) {
    let rest = card
    for (let divisor = 2; divisor * divisor <= rest; divisor++) {
      while (rest % divisor === 0) {
        primes.add(divisor)
        rest /= divisor
      }
    }
    if (rest > 1) primes.add(rest)
  }

  function exponent(card: number, prime: number) {
    let count = 0
    for (; card % prime === 0; card /= prime) count++
    return count
  }

  const source = 0
  const sink = a + b + 1
  const pipes: number[][] = Array.from({ length: sink + 1 }, () => [])
  const target: number[] = []
  const connect = (from: number, to: number) => {
    pipes[from].push(target.push(to) - 1)
    pipes[to].push(target.push(from) - 1)
  }
  for (let card = 1; card <= a; card++) connect(source, card)
  for (let card = 1; card <= b; card++) connect(a + card, sink)
  for (const [r, s] of friends) connect(r, a + s)

  function largestFlow(prime: number) {
    const supplies = [...red, ...blue].map((card) => exponent(card, prime))
    const room = target.map((_, pipe) => (pipe % 2 === 1 ? 0 : (supplies[pipe / 2] ?? Infinity)))
    let seen: boolean[] = []

    function send(place: number): boolean {
      if (place === sink) return true
      seen[place] = true
      for (const pipe of pipes[place]) {
        if (room[pipe] === 0 || seen[target[pipe]] || !send(target[pipe])) continue
        room[pipe]--
        room[pipe ^ 1]++
        return true
      }
      return false
    }

    let units = 0
    while (send(source)) {
      units++
      seen = []
    }
    return units
  }

  return [...primes].reduce((moves, prime) => moves + largestFlow(prime), 0)
}
