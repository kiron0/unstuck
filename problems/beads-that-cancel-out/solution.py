def main():
    _, first = map(int, input().split())
    values = [0] + list(map(int, input().split()))
    after = [first] + list(map(int, input().split()))

    last = {0: 0}
    total = 0
    bead = first
    while bead:
        total += values[bead]
        last[total] = bead
        bead = after[bead]

    stay = []
    total = 0
    bead = after[last[0]]
    while bead:
        stay.append(bead)
        total += values[bead]
        bead = after[last[total]]
    print(*stay or [0])


main()
