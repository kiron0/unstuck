def main():
    left, following, step, m = map(int, input().split())

    def join(first, second):
        p, q, s, t = first
        factor, number, extra, more = second
        return (
            p * factor % m,
            (q * factor + number) % m,
            (s * factor + t * number + extra) % m,
            (t + more) % m,
        )

    rest = 0
    limit = 10
    while left:
        if following < limit:
            count = min(left, (limit - following + step - 1) // step)
            block = (1, 0, 0, 0)
            power = (limit % m, 1, 0, step % m)
            steps = count
            while steps:
                if steps % 2:
                    block = join(block, power)
                power = join(power, power)
                steps //= 2
            rest = (rest * block[0] + following * block[1] + block[2]) % m
            following += count * step
            left -= count
        limit *= 10
    print(rest)


main()
