MOD = 1000000007


def count(n, most):
    plans = [1]
    for lengths in range(1, n + 1):
        plans.append(sum(plans[max(0, lengths - most) : lengths]) % MOD)
    return plans[n]


n, k, d = map(int, input().split())
print((count(n, k) - count(n, d - 1)) % MOD)
