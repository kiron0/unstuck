def prime_numbers(top):
    is_prime = [True] * (top + 1)
    for number in range(2, top + 1):
        if is_prime[number]:
            yield number
            for multiple in range(number * number, top + 1, number):
                is_prime[multiple] = False


def split(card, small_primes):
    exponents = {}
    for prime in small_primes:
        if prime * prime > card:
            break
        while card % prime == 0:
            exponents[prime] = exponents.get(prime, 0) + 1
            card //= prime
    if card > 1:
        exponents[card] = exponents.get(card, 0) + 1
    return exponents


def main():
    a, _, m = map(int, input().split())
    small_primes = list(prime_numbers(31700))
    red = [split(int(card), small_primes) for card in input().split()]
    blue = [split(int(card), small_primes) for card in input().split()]
    friends = [[] for _ in range(a)]
    for _ in range(m):
        r, s = map(int, input().split())
        friends[r - 1].append(s - 1)

    def send(start, prime, givers):
        seen = set()

        def visit(r):
            for s in friends[r]:
                if s in seen or prime not in blue[s]:
                    continue
                seen.add(s)
                owners = givers.setdefault(s, [])
                if len(owners) < blue[s][prime]:
                    owners.append(r)
                    return True
                for i, other in enumerate(owners):
                    if visit(other):
                        owners[i] = r
                        return True
            return False

        return visit(start)

    moves = 0
    for prime in set().union(*red):
        givers = {}
        for r in range(a):
            for _ in range(red[r].get(prime, 0)):
                moves += send(r, prime, givers)
    print(moves)


main()
