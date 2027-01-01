class Half {
  people: Int32Array
  start: number
  end: number

  constructor(most: number) {
    this.people = new Int32Array(2 * most + 2)
    this.start = most
    this.end = most
  }

  get size() {
    return this.end - this.start
  }

  pushFront(person: number) {
    this.people[--this.start] = person
  }

  pushBack(person: number) {
    this.people[this.end++] = person
  }

  popFront() {
    return this.people[this.start++]
  }

  popBack() {
    return this.people[--this.end]
  }
}

function solve(input: string) {
  const [n, ...events] = input.trim().split("\n")
  const head = new Half(2 * Number(n))
  const tail = new Half(2 * Number(n))

  function join(place: string, person: number) {
    if (place === "front") head.pushFront(person)
    else if (place === "middle") head.pushBack(person)
    else tail.pushBack(person)
  }

  function leave(place: string) {
    if (tail.size === 0) return -1
    if (place === "back") return tail.popBack()
    if (place === "middle") return head.size === tail.size ? head.popBack() : tail.popFront()
    return head.size > 0 ? head.popFront() : tail.popFront()
  }

  const left: number[] = []
  for (const event of events) {
    const [kind, place, person] = event.split(" ")
    if (kind === "join") join(place, Number(person))
    else left.push(leave(place))

    if (head.size > tail.size) tail.pushFront(head.popBack())
    if (tail.size > head.size + 1) head.pushBack(tail.popFront())
  }

  return left.join("\n")
}
