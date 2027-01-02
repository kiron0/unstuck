PRIME = 998244353


def main():
    input()
    songs = list(map(int, input().split()))
    sets_with = {genre: [used for used in range(1024) if used >> (genre - 1) & 1] for genre in range(1, 11)}
    ending_with = {genre: [0] * 1024 for genre in range(1, 11)}
    total = [1] + [0] * 1023
    for genre in songs:
        bit = 1 << (genre - 1)
        ending = ending_with[genre]
        for used in sets_with[genre]:
            added = ending[used] + total[used ^ bit]
            if added:
                ending[used] = (ending[used] + added) % PRIME
                total[used] = (total[used] + added) % PRIME
    print(sum(total[1:]) % PRIME)


main()
