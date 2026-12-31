type Part = { done: number; bag: number; wishes: number }

const join = (left: Part, right: Part): Part => {
  const more = Math.min(left.bag, right.wishes)
  return {
    done: left.done + right.done + more,
    bag: left.bag + right.bag - more,
    wishes: left.wishes + right.wishes - more,
  }
}

const empty = { done: 0, bag: 0, wishes: 0 }
const parcel = { done: 0, bag: 1, wishes: 0 }
const wish = { done: 0, bag: 0, wishes: 1 }

function solve(input: string) {
  const [first, street, ...lines] = input.trim().split("\n")
  const [n] = first.split(" ").map(Number)
  let size = 1
  while (size < n) size *= 2
  const tree = Array<Part>(2 * size).fill(empty)
  for (let i = 0; i < n; i++) tree[size + i] = street[i] === "P" ? parcel : wish
  for (let i = size - 1; i > 0; i--) tree[i] = join(tree[2 * i], tree[2 * i + 1])

  const flip = (house: number) => {
    let i = size + house - 1
    tree[i] = tree[i] === parcel ? wish : parcel
    while (i > 1) {
      i >>= 1
      tree[i] = join(tree[2 * i], tree[2 * i + 1])
    }
  }

  const walk = (from: number, to: number) => {
    let left: Part = empty
    let right: Part = empty
    let a = size + from - 1
    let b = size + to
    while (a < b) {
      if (a & 1) left = join(left, tree[a++])
      if (b & 1) right = join(tree[--b], right)
      a >>= 1
      b >>= 1
    }
    return join(left, right).done
  }

  const answers: number[] = []
  for (const line of lines) {
    const [kind, a, b] = line.split(" ").map(Number)
    if (kind === 1) flip(a)
    else answers.push(walk(a, b))
  }
  return answers.join("\n")
}
