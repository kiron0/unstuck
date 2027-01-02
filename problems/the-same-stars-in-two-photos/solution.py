def main():
    n = int(input())
    first = [complex(*map(int, input().split())) for _ in range(n)]
    second = [complex(*map(int, input().split())) for _ in range(n)]
    places = set(second)
    u = first[1] - first[0]
    length = (u * u.conjugate()).real
    arrows = [star - first[0] for star in first]
    ways = 0
    for start in second:
        for end in second:
            v = end - start
            if (v * v.conjugate()).real != length:
                continue
            turn = v * u.conjugate()
            ways += all(start + arrow * turn / length in places for arrow in arrows)
    print(ways)


main()
