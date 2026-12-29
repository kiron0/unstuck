function solve(input: string) {
  const [word, wanted] = input.trim().split("\n")

  const all = Array<number>(26).fill(0)
  let total = 1n
  ;[...word].forEach((sign, i) => {
    const letter = sign.charCodeAt(0) - 97
    all[letter]++
    total = (total * BigInt(i + 1)) / BigInt(all[letter])
  })

  const walk = (choose: (i: number, letter: number, block: bigint) => boolean) => {
    const count = [...all]
    let orders = total
    for (let i = 0; i < word.length; i++) {
      const left = word.length - i
      for (let letter = 0; letter < 26; letter++) {
        if (!count[letter]) continue
        const block = (orders * BigInt(count[letter])) / BigInt(left)
        if (!choose(i, letter, block)) continue
        orders = block
        count[letter]--
        break
      }
    }
  }

  let place = 1n
  walk((i, letter, block) => {
    if (word.charCodeAt(i) - 97 === letter) return true
    place += block
    return false
  })

  let k = BigInt(wanted)
  let found = ""
  walk((_, letter, block) => {
    if (k > block) {
      k -= block
      return false
    }
    found += String.fromCharCode(97 + letter)
    return true
  })

  return `${place}\n${found}`
}
