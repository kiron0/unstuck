function solve(input: string) {
  let line = input.trim()
  if (line.length > 3000) throw new Error("The line is too long for this way")
  const flat = (text: string) => {
    let sum = 0n
    for (const term of text.split(/(?=[+-])/)) {
      let product = term[0] === "-" ? -1n : 1n
      for (const factor of term.replace(/^[+-]/, "").split("*")) product *= factor[0] === "m" ? -BigInt(factor.slice(1)) : BigInt(factor)
      sum += product
    }
    return sum
  }
  while (line.includes("(")) {
    line = line.replace(/\(([^()]*)\)/, (_, inner: string) => {
      const value = flat(inner)
      return value < 0n ? `m${-value}` : `${value}`
    })
  }
  const result = flat(line) % 1000003n
  return result < 0n ? result + 1000003n : result
}
