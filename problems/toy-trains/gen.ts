function build(random: Random, n: number, q: number, cuts: number) {
  const front = Array<number>(n + 1).fill(0)
  const behind = Array<number>(n + 1).fill(0)
  const steps: string[] = []
  const closed: number[] = []
  const ends = Array.from({ length: n }, (_, i) => [i + 1, i + 1])
  const other = new Map<number, number>()
  for (const [car] of ends) other.set(car, car)
  const firsts = Array.from({ length: n }, (_, i) => i + 1)
  const take = (list: number[]) => {
    const place = random(0, list.length - 1)
    const value = list[place]
    list[place] = list[list.length - 1]
    list.pop()
    return value
  }
  while (steps.length < q) {
    const cut = closed.length > 0 && (firsts.length < 2 || random(1, 100) <= cuts)
    if (!cut && firsts.length < 2) break
    if (cut) {
      const car = take(closed)
      let last = car
      let head = car
      if (n <= 2000) {
        while (behind[last]) last = behind[last]
        while (front[head]) head = front[head]
        other.set(head, front[car])
        other.set(car, last)
        behind[front[car]] = 0
        front[car] = 0
        firsts.push(car)
        steps.push(`cut ${car}`)
      } else {
        closed.push(car)
        break
      }
    } else {
      const one = take(firsts)
      const two = take(firsts)
      const a = other.get(one)!
      behind[a] = two
      front[two] = a
      other.set(one, other.get(two)!)
      firsts.push(one)
      closed.push(two)
      steps.push(`join ${a} ${two}`)
    }
  }
  return `${n} ${steps.length}\n${steps.join("\n")}`
}

function small(random: Random) {
  return build(random, random(2, 8), random(1, 14), random(20, 60))
}

function large(random: Random) {
  return build(random, 100000, 99999, 0)
}

function edges(random: Random) {
  const n = 100000
  const join = (length: number, step: (i: number) => string) => Array.from({ length }, (_, i) => step(i))
  const pack = (cars: number, steps: string[]) => `${cars} ${steps.length}\n${steps.join("\n")}`
  return [
    "2 1\njoin 2 1",
    "2 2\njoin 1 2\ncut 2",
    "3 5\njoin 1 2\njoin 2 3\ncut 2\njoin 3 1\ncut 1",
    pack(n, join(n - 1, (i) => `join ${i + 1} ${i + 2}`)),
    pack(n, join(n - 1, (i) => `join ${n - i} ${n - i - 1}`)),
    pack(n, [...join(n / 2, (i) => `join ${i + 1} ${i + 2}`), ...join(n / 2, (i) => `cut ${i + 2}`)]),
    pack(n, join(n, (i) => (i % 2 ? "cut 2" : "join 1 2"))),
    pack(n, [...join(49999, (i) => `join ${i + 1} ${i + 2}`), ...join(50001, (i) => (i % 2 ? "join 25000 25001" : "cut 25001"))]),
    build(random, 1500, 2500, 45),
    build(random, 1000, 3000, 30),
  ]
}
