const mod = 67108859

function add(tree: number[], place: number, value: number) {
  for (let i = place + 1; i < tree.length; i += i & -i) tree[i] = (tree[i] + value) % mod
}

function sum(tree: number[], first: number, last: number) {
  let total = 0
  for (let i = last + 1; i > 0; i -= i & -i) total += tree[i]
  for (let i = first; i > 0; i -= i & -i) total -= tree[i]
  return ((total % mod) + mod) % mod
}

function watch(codes: number[], base: number) {
  const n = codes.length
  const powers = [1]
  for (let i = 1; i < n; i++) powers.push((powers[i - 1] * base) % mod)

  const forwards = new Array<number>(n + 1).fill(0)
  const backwards = new Array<number>(n + 1).fill(0)
  const current = [...codes]
  for (let i = 0; i < n; i++) {
    add(forwards, i, codes[i] * powers[i])
    add(backwards, i, codes[i] * powers[n - 1 - i])
  }

  function change(place: number, code: number) {
    const difference = code - current[place]
    current[place] = code
    add(forwards, place, difference * powers[place])
    add(backwards, place, difference * powers[n - 1 - place])
  }

  function mirror(first: number, last: number) {
    const left = (sum(forwards, first, last) * powers[n - 1 - last]) % mod
    const right = (sum(backwards, first, last) * powers[first]) % mod
    return left === right
  }

  return { change, mirror }
}

function solve(input: string) {
  const [, sign, ...events] = input.trim().split("\n")
  const codes = [...sign].map((letter) => letter.charCodeAt(0))
  const watchers = [911, 3571].map((base) => watch(codes, base))

  const answers: string[] = []
  for (const event of events) {
    const [kind, a, b] = event.split(" ")
    if (kind === "1") {
      for (const { change } of watchers) change(Number(a) - 1, b.charCodeAt(0))
    } else {
      const fine = watchers.every(({ mirror }) => mirror(Number(a) - 1, Number(b) - 1))
      answers.push(fine ? "yes" : "no")
    }
  }

  return answers.join("\n")
}
