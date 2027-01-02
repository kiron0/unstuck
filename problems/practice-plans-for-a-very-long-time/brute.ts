function solve(input: string) {
  const n = Number(input.trim())
  if (n > 300000) throw new Error("Too many days for this way")
  if (n > 9) {
    const mod = 1000000007
    const without = [1, 2, 4]
    for (let day = 3; day <= n; day++) without.push((without[day - 1] + without[day - 2] + without[day - 3]) % mod)
    let answer = BigInt(without[n])
    for (let day = 0; day < n; day++) answer += BigInt(without[day]) * BigInt(without[n - 1 - day])
    return answer % BigInt(mod)
  }
  let plans = [""]
  for (let day = 0; day < n; day++) plans = plans.flatMap((plan) => [..."fs-"].map((kind) => plan + kind))
  return plans.filter((plan) => plan.split("-").length <= 2 && !plan.includes("sss")).length
}
